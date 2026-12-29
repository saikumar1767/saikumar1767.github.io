import test from 'node:test';
import assert from 'node:assert/strict';
import { makeAnalytics, sourceFields, linkEvent } from '../src/analytics.mjs';
const origin = 'https://saikumar1767.github.io';
const id = 'G-TEST000001';
const key = 'portfolio.analytics.v1';

function harness({url = origin, choice, navigator = {}, unavailable = false, measurement = id} = {}) {
  const scripts = [], storage = new Map([[key, choice]]), events = new Map(), cookies = [];
  const win = {
    location: {origin: url, search: '?utm_source=linkedin&email=private%40example.org'},
    navigator, addEventListener: (k, f) => events.set(k, f),
    localStorage: {
      getItem(k) { if (unavailable) throw Error('blocked'); return storage.get(k); },
      setItem(k,v) { if (unavailable) throw Error('blocked'); storage.set(k,v); }
    },
    document: {
      referrer: 'https://www.linkedin.com/in/secret?name=secret',
      createElement: () => ({}), head: { appendChild(el) { scripts.push(el); } },
      addEventListener: (k, f) => events.set(k, f),
      removeEventListener: (k, f) => { if (events.get(k) === f) events.delete(k); },
      get cookie() {return 'portfolio_ga=1; portfolio_ga_TEST000001=2; unrelated=3';},
      set cookie(v) {cookies.push(v);}
    }
  };
  const api = makeAnalytics(win, measurement);
  const names = () => (win.dataLayer || []).filter(e => e[0] === 'event').map(e => e[1]);
  const click = (href, title, type='click', button=0) => events.get(type)?.({
    type, button, target: { closest: () => anchor(href, title) }
  });
  return {api, win, names, scripts, storage, events, cookies, click};
}
function anchor(href, title) {
  return {getAttribute: () => href,
    closest: () => title && ({dataset:{project:title}})};
}
test('missing, malformed and off-site configurations are inert', () => {
  for (const opts of [{measurement:''},{measurement:'G-ABC" /'},{url:'http://localhost:5173'},
    {url:origin+'.invalid'}, {url:'https://someone.github.io'}]) {
    const x=harness(opts); x.api.choose('allow'); assert.equal(x.api.state(),'disabled');
    assert.equal(x.win.dataLayer, undefined); assert.equal(x.scripts.length,0);
  }
});
test('no tag or queue before consent, no replay of previous actions', () => {
  const h=harness(); h.api.contactResult(true); h.click('mailto:test@example.org');
  assert.equal(h.api.state(),'ask'); assert.equal(h.win.dataLayer,undefined);
  h.api.choose('decline'); assert.equal(h.scripts.length,0); assert.equal(h.win.dataLayer,undefined);
  h.api.choose('allow'); assert.deepEqual(h.names(),['page_view']);
});
test('GPC, DNT and blocked storage override a prior opt-in', () => {
  for (const opts of [{navigator:{globalPrivacyControl:true}}, {navigator:{doNotTrack:'1'}},{unavailable:true}]) {
    const h=harness({choice:'allow', ...opts}); h.api.choose('allow'); h.api.contactResult(true);
    assert.equal(h.api.state(),'blocked');assert.equal(h.scripts.length,0);
  }
});
test('return visit has one page view, no repeated config or history-triggered view', () => {
  const h=harness({choice:'allow'}); h.api.choose('allow'); h.events.get('pageshow')();
  h.click('#projects'); h.click('#top'); h.click('#experience');
  assert.equal(h.scripts.length,1); assert.equal(h.scripts[0].referrerPolicy,'no-referrer');
  assert.deepEqual(h.names(),['page_view']); const queue=h.win.dataLayer;
  assert.equal(queue.filter(x=>x[0]==='config').length,1);
  assert.equal(queue.find(x=>x[0]==='config')[2].send_page_view,false);
  assert.equal(queue[0][2].ad_storage,'denied'); assert.equal(queue[0][2].ad_user_data,'denied');
  const settings=queue.find(x=>x[0]==='set')[1];
  assert.equal(settings.allow_google_signals,false); assert.equal(settings.allow_ad_personalization_signals,false);
  assert.equal(settings.campaign_source,'linkedin');assert.equal(settings.cookie_expires,2592000);
});
test('only known actions sent, ignoring email, title, query, text and form contents', () => {
  const h=harness({choice:'allow'}); h.click('/Sai-Kumar-Reddy-Kasarla-Resume.pdf');
  h.click('mailto:person@example.org'); h.click('https://github.com/saikumar1767');
  h.click('https://www.linkedin.com/in/secret');h.click('https://github.com/saikumar1767','Event Search');
  h.click('https://attacker.example/'); h.click('https://github.com','private input');
  h.api.contactResult(true);h.api.contactResult(false);
  assert.deepEqual(h.names(),['page_view','resume_open','email_click','github_click','linkedin_click',
    'project_search','contact_success','contact_error']);
  assert.doesNotMatch(JSON.stringify(h.win.dataLayer),/private|@|secret|example\.org|name=|utm_source/);
});
test('same GitHub destination still distinguishes two different cards and middle clicks', () => {
  const h=harness({choice:'allow'});h.click('https://github.com','Fake News Detection System','auxclick',1);
  h.click('https://github.com','Event Search','auxclick',1);
  h.click('https://github.com','Slot Booking Application','auxclick',2);
  assert.deepEqual(h.names(),['page_view','project_news','project_search']);
  assert.equal(linkEvent(anchor('https://github.com','Renewable Energy Analytics')),'project_energy');
  assert.equal(linkEvent(anchor('#','SentinelOps')),'project_sentinelops');
  assert.equal(linkEvent(anchor('#','Market Sentiment Risk Overlay')),'project_sentiment');
  assert.equal(linkEvent(anchor('#','NHL Leaderboard Stats')),'project_nhl');
  assert.equal(linkEvent(anchor('#','Slot Booking Application')),'project_booking');
});
test('source handling allows only broad, fixed buckets', () => {
  const a=sourceFields('?utm_source=private%40example.org&utm_campaign=secret','https://jobs.linkedin.com/in/secret');
  assert.deepEqual(a,{page_location:origin+'/',page_referrer:'https://linkedin.com/'});
  for (const r of ['https://notlinkedin.com/','bad url','https://private.example/','https://linkedin.com.example/'])
    assert.equal(sourceFields('',r).page_referrer,'');
  for(const name of ['resume','email','application','linkedin','github'])
    assert.equal(sourceFields('?utm_source='+name,'').campaign_source,name);
});
test('revocation disables future events, cleans only portfolio cookies and re-grant avoids duplicate views', () => {
  const h=harness({choice:'allow'});h.api.choose('decline');
  assert.equal(h.win['ga-disable-'+id],true); assert.equal(h.cookies.length,2);
  assert.ok(h.cookies.every(c=>c.startsWith('portfolio_')&&c.includes('Max-Age=0')));
  h.click('mailto:hello@example.org'); h.api.contactResult(true); assert.deepEqual(h.names(),['page_view']);
  h.api.choose('allow');h.click('https://github.com/');
  assert.deepEqual(h.names(),['page_view','github_click']);assert.equal(h.scripts.length,1);
});
test('changes in another tab propagate, including clearing site data', () => {
  const h=harness({choice:'allow'});let changes=0;const off=h.api.subscribe(()=>changes++);
  h.storage.delete(key);h.events.get('storage')({key:null});h.api.contactResult(true);
  assert.equal(h.api.state(),'ask'); assert.deepEqual(h.names(),['page_view']);
  assert.equal(changes,1);off();h.api.choose('decline');assert.equal(changes,1);
});
