import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const source=readFileSync(new URL("../src/main.js",import.meta.url),"utf8");
const ctx=vm.createContext({document:{querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(source.replace(/render\(\);?\s*$/,""),ctx);
test("fixed prizes stay highest across all supported case counts",()=>{
  for(let count=3;count<=40;count++){
    const board=ctx.fixedPrizeBoard(count,1,[3000,20000,10000]);
    assert.deepEqual(Array.from(board.slice(-3)),[3000,10000,20000]);
    assert.equal(new Set(board).size,count);
    assert.ok(board.slice(0,-3).every(n=>Number.isInteger(n)&&n>=1&&n<3000));
    assert.equal(board.filter(n=>n<=1500).length,Math.floor((count-3)/2));
  }
});
test("tight ranges and invalid prizes",()=>{
  assert.deepEqual(Array.from(ctx.fixedPrizeBoard(6,0,[3,4,5])),[0,1,2,3,4,5]);
  assert.throws(()=>ctx.fixedPrizeBoard(7,0,[3,4,5]));
  assert.throws(()=>ctx.fixedPrizeBoard(2,0,[3,4,5]));
  assert.throws(()=>ctx.fixedPrizeBoard(5,0,[3,3,5]));
});
