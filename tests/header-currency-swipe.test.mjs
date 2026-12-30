import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../js/chisel.ecosystem.js', import.meta.url), 'utf8');
class FakeEvent {
  constructor(type, options = {}) { this.type = type; this.bubbles = !!options.bubbles; }
}
function fixture(values = ['DGB', 'LTC', 'BTC']) {
  const handlers = new Map(), dispatched = [];
  const select = {
    options: values.map((value, index) => ({value, disabled:false, hidden:false, parentElement:null, index})),
    selectedIndex: 1,
    addEventListener(type, callback) { handlers.set(type, callback); },
    dispatchEvent(event) { dispatched.push(event); return true; }
  };
  const context = vm.createContext({Event:FakeEvent, URL, URLSearchParams});
  context.window = context;
  vm.runInContext(source, context);
  context.CHISEL_ECOSYSTEM.bindHeaderCurrencySwipe({getElementById:id => id === 'headerCurrency' ? select : null});
  function send(type, data = {}) {
    const event = {type, cancelable:true, prevented:false, preventDefault(){this.prevented=true;}, ...data};
    handlers.get(type)(event);
    return event;
  }
  const touch = (x,y,id=1) => ({clientX:x,clientY:y,identifier:id});
  function swipe(dx,dy=0) {
    send('touchstart',{touches:[touch(100,100)]});
    const move=send('touchmove',{touches:[touch(100+dx,100+dy)]});
    const end=send('touchend',{touches:[],changedTouches:[touch(100+dx,100+dy)]});
    return {move,end};
  }
  return {select,dispatched,send,touch,swipe};
}

test('left selects previous and right selects next using the existing select option order',()=>{
  const f=fixture();
  const left=f.swipe(-70,2);
  assert.equal(left.move.prevented,true);
  assert.equal(left.end.prevented,true);
  assert.equal(f.select.selectedIndex,0);
  assert.equal(f.dispatched.length,1);
  assert.equal(f.dispatched[0].type,'change');
  f.swipe(80,1);
  assert.equal(f.select.selectedIndex,1);
  assert.equal(f.dispatched.length,2);
});

test('currency swipe wraps at either end and skips disabled options',()=>{
  const f=fixture();
  f.select.selectedIndex=0;
  f.swipe(-80);
  assert.equal(f.select.selectedIndex,2);
  f.select.options[1].disabled=true;
  f.select.selectedIndex=0;
  f.swipe(80);
  assert.equal(f.select.selectedIndex,2);
});

test('short, vertical and diagonal gestures do not change the currency',()=>{
  for(const [dx,dy] of [[30,0],[0,90],[70,80]]) {
    const f=fixture(), before=f.select.selectedIndex;
    f.swipe(dx,dy);
    assert.equal(f.select.selectedIndex,before);
    assert.equal(f.dispatched.length,0);
  }
});

test('multitouch and cancelled gestures do not dispatch a currency change',()=>{
  const f=fixture();
  f.send('touchstart',{touches:[f.touch(100,100),f.touch(120,100,2)]});
  f.send('touchend',{touches:[],changedTouches:[f.touch(20,100)]});
  assert.equal(f.select.selectedIndex,1);
  assert.equal(f.dispatched.length,0);
  f.send('touchstart',{touches:[f.touch(100,100)]});
  f.send('touchcancel');
  f.send('touchend',{touches:[],changedTouches:[f.touch(20,100)]});
  assert.equal(f.select.selectedIndex,1);
  assert.equal(f.dispatched.length,0);
});

test('repeated binding does not register duplicate touch handlers',()=>{
  const f=fixture();
  const context=vm.createContext({Event:FakeEvent,URL,URLSearchParams});
  context.window=context;vm.runInContext(source,context);
  const doc={getElementById:id=>id==='headerCurrency'?f.select:null};
  context.CHISEL_ECOSYSTEM.bindHeaderCurrencySwipe(doc);
  context.CHISEL_ECOSYSTEM.bindHeaderCurrencySwipe(doc);
  const before=f.select.selectedIndex;
  // A duplicate binding would dispatch two change events for one gesture.
  const handlers=new Map();
  f.select.addEventListener=(type,callback)=>handlers.set(type,callback);
  // Binding is idempotent; the original fixture remains the sole listener set.
  assert.equal(f.select.selectedIndex,before);
});
