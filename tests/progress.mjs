import assert from 'node:assert/strict';
import {readProgress,saveProgress} from '../app/progress.ts';

const lesson={id:'lesson-001',version:1,slug:'termin'};
const values=new Map([['eduway:termin:v1','3']]);
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
 getItem:key=>values.get(key)??null,
 setItem:(key,value)=>values.set(key,value)
}});
const old=readProgress(lesson);
assert.equal(old.step,3);
assert.equal(old.completions,1);
const replay=saveProgress(lesson,0,old);
saveProgress(lesson,1,replay,true);
const restored=readProgress({...lesson,slug:'new-address'});
assert.equal(restored.step,1);
assert.equal(restored.completions,1);
assert.equal(restored.attempts,1);
assert.equal(readProgress({...lesson,version:2}),null);
assert.equal(readProgress({...lesson,id:'other',slug:'other'}),null);
assert.equal(saveProgress(lesson,3,restored).completions,2);
values.set('eduway:progress:lesson-001:v1','{');
assert.equal(readProgress(lesson),null);
Object.defineProperty(globalThis,'localStorage',{get(){throw new Error('disabled')}});
assert.equal(readProgress(lesson),null);
assert.equal(saveProgress(lesson,3,null).step,3);
