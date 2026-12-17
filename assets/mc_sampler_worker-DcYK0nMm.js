var p9=Object.defineProperty;var _9=(e,r,n)=>r in e?p9(e,r,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[r]=n;var Y=(e,r,n)=>_9(e,typeof r!="symbol"?r+"":r,n);class Dr{constructor(r){Y(this,"entries",new Map);if(this.maxEntryCount=r,!(Number.isInteger(r)&&r>=1))throw new Error(`LruMap: the entry cap must be a positive integer, got ${r}`)}get size(){return this.entries.size}has(r){return this.entries.has(r)}get(r){if(!this.entries.has(r))return;const n=this.entries.get(r);return this.entries.delete(r),this.entries.set(r,n),n}set(r,n){if(this.entries.delete(r),this.entries.set(r,n),this.entries.size>this.maxEntryCount){const t=this.entries.keys().next().value;this.entries.delete(t)}}clear(){this.entries.clear()}}function g9(e){return e.lo!==null&&e.lo>=0&&e.hi===null}const fe="mean",Cr="geomean";function $9(e){return g9(e)?Cr:fe}const w9=1e-5;function q9(e){return(e.zeroDraws+e.infiniteDraws)/e.draws}function b9(e){return q9(e)>w9}function R9(e,r){const n={};for(const t of r){if(!(t in e))throw new Error(`cparam "${t}" is missing from the bound cparam values ${JSON.stringify(Object.keys(e).sort())}`);const i=e[t];if(typeof i!="number")throw new Error(`cparam "${t}" must be numeric, got ${JSON.stringify(i)}`);n[t]=i}return n}function i8(e,r){const n=R9(r,e);return JSON.stringify(e.map(t=>[t,n[t]]))}function y9(e,r){if(!("bind"in e))return e;const n=e.bind(r),t={valueRange:e.valueRange,params:e.params,point:n.point};if(n.bounds!==void 0&&(t.bounds=n.bounds),e.boundsTightness!==void 0&&(t.boundsTightness=e.boundsTightness),e.sampleStage!==void 0){if(n.sampleStagePoint===void 0)throw new Error(`a cparam-bearing form over params ${JSON.stringify(e.params)} declares an E[·] sample stage but its bind step returned no sampleStagePoint — regenerate form_fns`);t.sampleStage={params:e.sampleStage.params,point:n.sampleStagePoint}}return t}function M9(e,r,n){return"bind"in r?`${e}@${i8(r.cparams,n)}`:e}function L9(e,r){const n={};for(const[t,i]of Object.entries(e))n[t]="bind"in i?{params:i.params,point:i.bind(r).point,cparamBindingKey:i8(i.cparams,r)}:i;return n}const zq=Math.exp;function xq(e){if(e>=0)return 1/(1+Math.exp(-e));const r=Math.exp(e);return r/(1+r)}function rb(e,r,n,t){return Math.min(e*n,e*t,r*n,r*t)}function eb(e,r,n,t){return Math.max(e*n,e*t,r*n,r*t)}function nb(e,r,n,t){if(n<=0&&t>=0){if(n===0&&t===0)throw new Error("interval division by [0, 0]");return n===0?e>=0?e/t:-1/0:t===0&&r<=0?r/n:-1/0}return Math.min(e/n,e/t,r/n,r/t)}function tb(e,r,n,t){if(n<=0&&t>=0){if(n===0&&t===0)throw new Error("interval division by [0, 0]");return n===0?r<=0?r/t:1/0:t===0&&e>=0?e/n:1/0}return Math.max(e/n,e/t,r/n,r/t)}function N9(e,r,n,t){const i=y9(r,n);if(i.bounds&&!i.boundsTightness)throw new Error(`form ${e} has a bounds implementation but no boundsTightness — regenerate form_fns`);return{key:M9(e,r,n),params:i.params,valueRange:i.valueRange,locationStatistic:$9(i.valueRange),point:i.point,bounds:i.bounds??null,boundsTightness:i.bounds?i.boundsTightness:null,sampleStage:i.sampleStage,barrierRegistry:t&&L9(t,n),formEntryRef:{formId:e,cparamValues:{...n}}}}function ml(e){return ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Float64Array]"&&ke(Object.getPrototypeOf(e))==="Float64Array"}function ke(e){var n;if(e===null||typeof e!="object"&&typeof e!="function")return null;const r=(n=Object.getOwnPropertyDescriptor(e,"constructor"))==null?void 0:n.value;return typeof r!="function"?null:typeof r.name=="string"&&r.name!==""?r.name:null}function I9(e){const r=Object.getPrototypeOf(e);return ml(e)?"float64-array":Array.isArray(e)?ke(r)==="Array"?"array":"other":r===null||Object.getPrototypeOf(r)===null&&ke(r)==="Object"?"plain-object":"other"}function E9(e,r){pl(e,r,new Set,new WeakSet)}function A9(e,r){E9(e,r);const n=new Map,t=a=>{if(a===null||typeof a!="object")return a;if(ml(a)){let o=n.get(a);return o===void 0&&(o=new Float64Array(a),n.set(a,o)),o}return Array.isArray(a)?a.map(t):Object.fromEntries(Object.keys(a).map(o=>[o,t(a[o])]))};return{value:t(e),transfer:[...n.values()].map(a=>a.buffer)}}const S9=/^[A-Za-z_$][A-Za-z0-9_$]*$/;function P9(e,r){return S9.test(r)?`${e}.${r}`:`${e}[${JSON.stringify(r)}]`}function gr(e,r){throw new Error(`plain data: ${e} ${r}`)}function pl(e,r,n,t){switch(typeof e){case"boolean":case"number":case"string":return;case"undefined":gr(r,"is undefined (absence is null in plain data)");case"function":gr(r,"is a function");case"symbol":gr(r,"is a symbol");case"bigint":gr(r,"is a bigint")}if(e===null)return;const i=e;if(t.has(i))return;n.has(i)&&gr(r,"is part of a cycle");const a=I9(i);if(a==="float64-array"){Object.prototype.toString.call(i.buffer)==="[object SharedArrayBuffer]"&&gr(r,"is a Float64Array over a SharedArrayBuffer, which a structured clone shares rather than copies"),t.add(i);return}if(a==="other"){const o=ke(Object.getPrototypeOf(i));gr(r,`is an instance of ${o??"an unnamed class"} (plain data is plain objects, arrays and Float64Arrays; a structured clone would strip its prototype silently)`)}n.add(i),a==="array"?T9(i,r,n,t):k9(i,r,n,t),n.delete(i),t.add(i)}function T9(e,r,n,t){const i=Reflect.ownKeys(e);for(let a=0;a<e.length;a++){const o=`${r}[${a}]`,s=Object.getOwnPropertyDescriptor(e,a);s===void 0&&gr(o,"is a hole (absence is null in plain data)"),"value"in s||gr(o,"is an accessor property, which a structured clone would replace by its current value"),pl(s.value,o,n,t)}if(i.length!==e.length+1){const a=i.find(o=>o!=="length"&&!(typeof o=="string"&&/^(0|[1-9][0-9]*)$/.test(o)&&Number(o)<e.length));gr(r,typeof a=="symbol"?`has a symbol key ${String(a)}, which a structured clone drops`:`has a property ${JSON.stringify(a)} beside its elements`)}}function k9(e,r,n,t){for(const i of Reflect.ownKeys(e)){typeof i=="symbol"&&gr(r,`has a symbol key ${String(i)}, which a structured clone drops`);const a=P9(r,i),o=Object.getOwnPropertyDescriptor(e,i);o.enumerable||gr(a,"is not enumerable, so a structured clone would drop it"),"value"in o||gr(a,"is an accessor property, which a structured clone would replace by its current value"),pl(o.value,a,n,t)}}const F9=2;function $e(e){return e.kind==="pool"?`pool:${e.poolToken}`:`composite:${e.compositeToken}`}function on(e){return e.kind==="pool"?[e.poolToken]:e.innerPoolTokens}function O9(e,r){return e.budgetMs===r.budgetMs&&e.updateIntervalMs===r.updateIntervalMs&&e.chunkLimitPerPool===r.chunkLimitPerPool&&e.poolTokens.length===r.poolTokens.length&&e.poolTokens.every((n,t)=>n===r.poolTokens[t])}class D9{constructor(){Y(this,"runs",new Map);Y(this,"highestRunIdSeen",0);Y(this,"nextRunIndex",0)}reconcile(r,n){const t=new Set,i=new Set;for(const u of r){if(!(Number.isInteger(u.runId)&&u.runId>=1))throw new Error(`a run's id is a positive integer, got ${u.runId}`);if(t.has(u.runId))throw new Error(`run ${u.runId} is listed twice in one demand`);t.add(u.runId);for(const l of u.poolTokens){if(i.has(l))throw new Error(`pool ${l} is in two runs of one demand; a pool is in at most one active run`);i.add(l)}}const a=[];for(const[u,l]of this.runs)t.has(u)||(a.push({runId:u,finalUnits:this.unitsAdvancedSinceLastPost(l)}),this.runs.delete(u));const o=[],s=this.highestRunIdSeen;for(const u of r){const l=this.runs.get(u.runId);if(l!==void 0){if(!O9(l.spec,u))throw new Error(`run ${u.runId} was listed again with another description`);o.push(...this.offer(l,n(u)).map(f=>({runId:u.runId,unit:f})))}else if(u.runId>s){const f={spec:u,offer:{advanceablePoolTokens:new Set,namedPoolTokens:new Set,units:[]},poolCursor:0,firstChunkMs:null,advanceSerial:0,pools:new Map,units:new Map};this.runs.set(u.runId,f),this.offer(f,n(u))}this.highestRunIdSeen=Math.max(this.highestRunIdSeen,u.runId)}return{stopped:a,unitsLeaving:o}}isActive(r){return this.runs.has(r)}activeRuns(){return[...this.runs.values()].map(r=>r.spec)}hasAdvance(){for(const r of this.runs.values())if(r.spec.poolTokens.some(n=>this.canAdvance(r,n)))return!0;return!1}takeNextAdvance(){const r=[...this.runs.values()];for(let n=0;n<r.length;n++){const t=(this.nextRunIndex+n)%r.length,i=r[t],a=i.spec.poolTokens.length;for(let o=0;o<a;o++){const s=(i.poolCursor+o)%a,u=i.spec.poolTokens[s];if(this.canAdvance(i,u))return i.poolCursor=(s+1)%a,this.nextRunIndex=(t+1)%r.length,{runId:i.spec.runId,poolToken:u}}}return null}recordAdvance(r,n,t,i){const a=this.activeRun(r);a.firstChunkMs??(a.firstChunkMs=t),a.advanceSerial+=1;let o=a.pools.get(n);o===void 0&&(o={chunksInRun:0,exhausted:!1,lastAdvanceSerial:0},a.pools.set(n,o)),o.chunksInRun+=1,o.lastAdvanceSerial=a.advanceSerial,i||(o.exhausted=!0)}unitsDueAfterAdvance(r,n,t){const i=this.activeRun(r),a=[];for(const o of i.units.values())on(o.unit).includes(n)&&this.unitIsDue(i,o,t)&&a.push(o.unit);return a}recordPost(r,n,t,i){const a=this.activeRun(r),o=a.units.get($e(n));if(o===void 0)throw new Error(`run ${r} has no posting unit ${$e(n)}`);o.posted=!0,o.postedAtSerial=a.advanceSerial,o.lastPostEndMs=i,o.lastPostCostMs=i-t}closeEndedRuns(r){const n=[];for(const[t,i]of this.runs)this.hasEnded(i,r)&&(n.push({runId:t,finalUnits:this.unitsAdvancedSinceLastPost(i)}),this.runs.delete(t));return n}clear(){this.runs.clear(),this.nextRunIndex=0}activeRun(r){const n=this.runs.get(r);if(n===void 0)throw new Error(`run ${r} is not active`);return n}offer(r,n){const t=new Set(n.units.map($e)),i=[];for(const[a,o]of r.units)t.has(a)||(this.advancedSinceLastPost(r,o)&&i.push(o.unit),r.units.delete(a));for(const a of n.units){const o=$e(a);r.units.has(o)||r.units.set(o,{unit:a,posted:!1,postedAtSerial:0,lastPostEndMs:0,lastPostCostMs:0})}return r.offer=n,i}canAdvance(r,n){if(!r.offer.advanceablePoolTokens.has(n))return!1;const t=r.pools.get(n);return t===void 0||!this.poolIsDone(r,t)}poolIsDone(r,n){return n.exhausted||r.spec.chunkLimitPerPool!==null&&n.chunksInRun>=r.spec.chunkLimitPerPool}hasEnded(r,n){if(r.spec.chunkLimitPerPool===null&&r.firstChunkMs!==null&&n-r.firstChunkMs>=r.spec.budgetMs)return!0;const i=r.spec.poolTokens.filter(a=>r.offer.namedPoolTokens.has(a));return i.length===0?!0:i.every(a=>{const o=r.pools.get(a);return o!==void 0&&this.poolIsDone(r,o)})}advancedSinceLastPost(r,n){return on(n.unit).some(t=>{var i;return(((i=r.pools.get(t))==null?void 0:i.lastAdvanceSerial)??0)>n.postedAtSerial})}unitsAdvancedSinceLastPost(r){return[...r.units.values()].filter(n=>this.advancedSinceLastPost(r,n)).map(n=>n.unit)}unitIsDue(r,n,t){if(!n.posted)return on(n.unit).filter(a=>r.spec.poolTokens.includes(a)).every(a=>{var o;return(((o=r.pools.get(a))==null?void 0:o.chunksInRun)??0)>=1});if(!this.advancedSinceLastPost(r,n))return!1;const i=t-n.lastPostEndMs;return i<r.spec.updateIntervalMs?!1:n.unit.kind==="pool"||i>=F9*n.lastPostCostMs}}function a8(e){return{statistic:e,n:0,mean:0,m2:0,zeroDraws:0,infiniteDraws:0}}function ol(e,r){const n=e.statistic===Cr;let{n:t,mean:i,m2:a,zeroDraws:o,infiniteDraws:s}=e;for(let u=0;u<r.length;u++){const l=r[u];let f=l;if(n){if(l===0){o+=1;continue}if(l===1/0){s+=1;continue}if(!(l>0))throw new Error(`running location statistic fold: draw ${l} at block index ${u} of a non-negative formula is negative or NaN`);f=Math.log(l)}else if(!Number.isFinite(l))throw new Error(`running location statistic fold: non-finite sample value ${l} at block index ${u}`);t+=1;const v=f-i;i+=v/t,a+=v*(f-i)}return{statistic:e.statistic,n:t,mean:i,m2:a,zeroDraws:o,infiniteDraws:s}}function Vr(e){return e.n+e.zeroDraws+e.infiniteDraws}function o8(e){const r=Vr(e);return r>0&&e.zeroDraws===r}function s8(e){if(Vr(e)===0)throw new Error("a running location statistic has no draws yet, so it has no statistic");if(e.statistic===fe)return{statistic:fe,value:e.mean};if(o8(e))return{statistic:Cr,value:0};const r={zeroDraws:e.zeroDraws,infiniteDraws:e.infiniteDraws,draws:Vr(e)};return b9(r)?{statistic:Cr,value:null,boundaryArtifactCounts:r}:{statistic:Cr,value:Math.exp(e.mean)}}function u8(e){return Math.sqrt(e.m2/(e.n-1)/e.n)}function Mr(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var sn,Gl;function C9(){if(Gl)return sn;Gl=1;function e(r){return r!==r}return sn=e,sn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var un,Ul;function X(){if(Ul)return un;Ul=1;var e=C9();return un=e,un}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ln,Wl;function B9(){if(Wl)return ln;Wl=1;var e=Math.floor;return ln=e,ln}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var fn,Xl;function yr(){if(Xl)return fn;Xl=1;var e=B9();return fn=e,fn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var vn,Kl;function H9(){if(Kl)return vn;Kl=1;function e(){return typeof Symbol=="function"&&typeof Symbol("foo")=="symbol"}return vn=e,vn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var cn,Vl;function G9(){if(Vl)return cn;Vl=1;var e=H9();return cn=e,cn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var dn,Yl;function U9(){if(Yl)return dn;Yl=1;var e=G9(),r=e();function n(){return r&&typeof Symbol.toStringTag=="symbol"}return dn=n,dn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var hn,jl;function W9(){if(jl)return hn;jl=1;var e=U9();return hn=e,hn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var mn,Ql;function l8(){if(Ql)return mn;Ql=1;var e=Object.prototype.toString;return mn=e,mn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var pn,Jl;function X9(){if(Jl)return pn;Jl=1;var e=l8();function r(n){return e.call(n)}return pn=r,pn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _n,Zl;function K9(){if(Zl)return _n;Zl=1;var e=Object.prototype.hasOwnProperty;function r(n,t){return n==null?!1:e.call(n,t)}return _n=r,_n}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var gn,zl;function V9(){if(zl)return gn;zl=1;var e=K9();return gn=e,gn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $n,xl;function Y9(){if(xl)return $n;xl=1;var e=typeof Symbol=="function"?Symbol:void 0;return $n=e,$n}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var wn,rf;function j9(){if(rf)return wn;rf=1;var e=Y9();return wn=e,wn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qn,ef;function Q9(){if(ef)return qn;ef=1;var e=j9(),r=typeof e=="function"?e.toStringTag:"";return qn=r,qn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var bn,nf;function J9(){if(nf)return bn;nf=1;var e=V9(),r=Q9(),n=l8();function t(i){var a,o,s;if(i==null)return n.call(i);o=i[r],a=e(i,r);try{i[r]=void 0}catch{return n.call(i)}return s=n.call(i),a?i[r]=o:delete i[r],s}return bn=t,bn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Rn,tf;function Ce(){if(tf)return Rn;tf=1;var e=W9(),r=X9(),n=J9(),t;return e()?t=n:t=r,Rn=t,Rn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var yn,af;function Z9(){if(af)return yn;af=1;var e=Ce(),r=typeof Uint32Array=="function";function n(t){return r&&t instanceof Uint32Array||e(t)==="[object Uint32Array]"}return yn=n,yn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Mn,of;function z9(){if(of)return Mn;of=1;var e=Z9();return Mn=e,Mn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ln,sf;function x9(){if(sf)return Ln;sf=1;var e=4294967295;return Ln=e,Ln}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Nn,uf;function rd(){if(uf)return Nn;uf=1;var e=typeof Uint32Array=="function"?Uint32Array:null;return Nn=e,Nn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var In,lf;function ed(){if(lf)return In;lf=1;var e=z9(),r=x9(),n=rd();function t(){var i,a;if(typeof n!="function")return!1;try{a=[1,3.14,-3.14,r+1,r+2],a=new n(a),i=e(a)&&a[0]===1&&a[1]===3&&a[2]===r-2&&a[3]===0&&a[4]===1}catch{i=!1}return i}return In=t,In}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var En,ff;function nd(){if(ff)return En;ff=1;var e=ed();return En=e,En}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var An,vf;function td(){if(vf)return An;vf=1;var e=typeof Uint32Array=="function"?Uint32Array:void 0;return An=e,An}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Sn,cf;function id(){if(cf)return Sn;cf=1;function e(){throw new Error("not implemented")}return Sn=e,Sn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Pn,df;function Qr(){if(df)return Pn;df=1;var e=nd(),r=td(),n=id(),t;return e()?t=r:t=n,Pn=t,Pn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Tn,hf;function ad(){if(hf)return Tn;hf=1;var e=Ce(),r=typeof Float64Array=="function";function n(t){return r&&t instanceof Float64Array||e(t)==="[object Float64Array]"}return Tn=n,Tn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var kn,mf;function od(){if(mf)return kn;mf=1;var e=ad();return kn=e,kn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Fn,pf;function sd(){if(pf)return Fn;pf=1;var e=typeof Float64Array=="function"?Float64Array:null;return Fn=e,Fn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var On,_f;function ud(){if(_f)return On;_f=1;var e=od(),r=sd();function n(){var t,i;if(typeof r!="function")return!1;try{i=new r([1,3.14,-3.14,NaN]),t=e(i)&&i[0]===1&&i[1]===3.14&&i[2]===-3.14&&i[3]!==i[3]}catch{t=!1}return t}return On=n,On}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Dn,gf;function ld(){if(gf)return Dn;gf=1;var e=ud();return Dn=e,Dn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Cn,$f;function fd(){if($f)return Cn;$f=1;var e=typeof Float64Array=="function"?Float64Array:void 0;return Cn=e,Cn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Bn,wf;function vd(){if(wf)return Bn;wf=1;function e(){throw new Error("not implemented")}return Bn=e,Bn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Hn,qf;function Jr(){if(qf)return Hn;qf=1;var e=ld(),r=fd(),n=vd(),t;return e()?t=r:t=n,Hn=t,Hn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Gn,bf;function cd(){if(bf)return Gn;bf=1;var e=Ce(),r=typeof Uint8Array=="function";function n(t){return r&&t instanceof Uint8Array||e(t)==="[object Uint8Array]"}return Gn=n,Gn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Un,Rf;function dd(){if(Rf)return Un;Rf=1;var e=cd();return Un=e,Un}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Wn,yf;function hd(){if(yf)return Wn;yf=1;var e=255;return Wn=e,Wn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Xn,Mf;function md(){if(Mf)return Xn;Mf=1;var e=typeof Uint8Array=="function"?Uint8Array:null;return Xn=e,Xn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Kn,Lf;function pd(){if(Lf)return Kn;Lf=1;var e=dd(),r=hd(),n=md();function t(){var i,a;if(typeof n!="function")return!1;try{a=[1,3.14,-3.14,r+1,r+2],a=new n(a),i=e(a)&&a[0]===1&&a[1]===3&&a[2]===r-2&&a[3]===0&&a[4]===1}catch{i=!1}return i}return Kn=t,Kn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Vn,Nf;function _d(){if(Nf)return Vn;Nf=1;var e=pd();return Vn=e,Vn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Yn,If;function gd(){if(If)return Yn;If=1;var e=typeof Uint8Array=="function"?Uint8Array:void 0;return Yn=e,Yn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var jn,Ef;function $d(){if(Ef)return jn;Ef=1;function e(){throw new Error("not implemented")}return jn=e,jn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Qn,Af;function wd(){if(Af)return Qn;Af=1;var e=_d(),r=gd(),n=$d(),t;return e()?t=r:t=n,Qn=t,Qn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Jn,Sf;function qd(){if(Sf)return Jn;Sf=1;var e=Ce(),r=typeof Uint16Array=="function";function n(t){return r&&t instanceof Uint16Array||e(t)==="[object Uint16Array]"}return Jn=n,Jn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Zn,Pf;function bd(){if(Pf)return Zn;Pf=1;var e=qd();return Zn=e,Zn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var zn,Tf;function Rd(){if(Tf)return zn;Tf=1;var e=65535;return zn=e,zn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var xn,kf;function yd(){if(kf)return xn;kf=1;var e=typeof Uint16Array=="function"?Uint16Array:null;return xn=e,xn}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var rt,Ff;function Md(){if(Ff)return rt;Ff=1;var e=bd(),r=Rd(),n=yd();function t(){var i,a;if(typeof n!="function")return!1;try{a=[1,3.14,-3.14,r+1,r+2],a=new n(a),i=e(a)&&a[0]===1&&a[1]===3&&a[2]===r-2&&a[3]===0&&a[4]===1}catch{i=!1}return i}return rt=t,rt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var et,Of;function Ld(){if(Of)return et;Of=1;var e=Md();return et=e,et}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var nt,Df;function Nd(){if(Df)return nt;Df=1;var e=typeof Uint16Array=="function"?Uint16Array:void 0;return nt=e,nt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var tt,Cf;function Id(){if(Cf)return tt;Cf=1;function e(){throw new Error("not implemented")}return tt=e,tt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var it,Bf;function Ed(){if(Bf)return it;Bf=1;var e=Ld(),r=Nd(),n=Id(),t;return e()?t=r:t=n,it=t,it}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var at,Hf;function Ad(){if(Hf)return at;Hf=1;var e=wd(),r=Ed(),n={uint16:r,uint8:e};return at=n,at}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ot,Gf;function Sd(){if(Gf)return ot;Gf=1;var e=Ad(),r;function n(){var t,i;return t=new e.uint16(1),t[0]=4660,i=new e.uint8(t.buffer),i[0]===52}return r=n(),ot=r,ot}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var st,Uf;function Zr(){if(Uf)return st;Uf=1;var e=Sd();return st=e,st}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ut,Wf;function Pd(){if(Wf)return ut;Wf=1;var e=Zr(),r;return e===!0?r=1:r=0,ut=r,ut}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var lt,Xf;function Td(){if(Xf)return lt;Xf=1;var e=Qr(),r=Jr(),n=Pd(),t=new r(1),i=new e(t.buffer);function a(o){return t[0]=o,i[n]}return lt=a,lt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ft,Kf;function _r(){if(Kf)return ft;Kf=1;var e=Td();return ft=e,ft}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var vt,Vf;function kd(){if(Vf)return vt;Vf=1;var e=Zr(),r;return e===!0?r=0:r=1,vt=r,vt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ct,Yf;function Fd(){if(Yf)return ct;Yf=1;var e=Qr(),r=Jr(),n=kd(),t=new r(1),i=new e(t.buffer);function a(o,s){return t[0]=o,i[n]=s>>>0,t[0]}return ct=a,ct}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var dt,jf;function zr(){if(jf)return dt;jf=1;var e=Fd();return dt=e,dt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ht,Qf;function Od(){if(Qf)return ht;Qf=1;function e(r){return r===0?.13333333333320124:.13333333333320124+r*(.021869488294859542+r*(.0035920791075913124+r*(.0005880412408202641+r*(7817944429395571e-20+r*-18558637485527546e-21))))}return ht=e,ht}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var mt,Jf;function Dd(){if(Jf)return mt;Jf=1;function e(r){return r===0?.05396825397622605:.05396825397622605+r*(.0088632398235993+r*(.0014562094543252903+r*(.0002464631348184699+r*(7140724913826082e-20+r*2590730518636337e-20))))}return mt=e,mt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/k_tan.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var pt,Zf;function Cd(){if(Zf)return pt;Zf=1;var e=_r(),r=zr(),n=Od(),t=Dd(),i=.7853981633974483,a=3061616997868383e-32,o=.3333333333333341,s=2147483647;function u(l,f,v){var d,p,m,h,c,_,q,R,w;return d=e(l),p=d&s|0,p>=1072010280&&(l<0&&(l=-l,f=-f),w=i-l,R=a-f,l=w+R,f=0),w=l*l,R=w*w,h=n(R),q=w*t(R),c=w*l,h=f+w*(c*(h+q)+f),h+=o*c,R=l+h,p>=1072010280?(q=v,(1-(d>>30&2))*(q-2*(l-(R*R/(R+q)-h)))):v===1?R:(w=r(R,0),q=h-(w-l),m=-1/R,_=r(m,0),c=1+_*w,_+m*(c+_*q))}return pt=u,pt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _t,zf;function Bd(){if(zf)return _t;zf=1;var e=Cd();return _t=e,_t}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var gt,xf;function Tr(){if(xf)return gt;xf=1;var e=2147483647;return gt=e,gt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $t,rv;function ce(){if(rv)return $t;rv=1;var e=2146435072;return $t=e,$t}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var wt,ev;function f8(){if(ev)return wt;ev=1;var e=1048575;return wt=e,wt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qt,nv;function Hd(){if(nv)return qt;nv=1;var e=Zr(),r;return e===!0?r=0:r=1,qt=r,qt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var bt,tv;function Gd(){if(tv)return bt;tv=1;var e=Qr(),r=Jr(),n=Hd(),t=new r(1),i=new e(t.buffer);function a(o){return t[0]=o,i[n]}return bt=a,bt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Rt,iv;function Ud(){if(iv)return Rt;iv=1;var e=Gd();return Rt=e,Rt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var yt,av;function Wd(){if(av)return yt;av=1;var e=Zr(),r,n,t;return e===!0?(n=1,t=0):(n=0,t=1),r={HIGH:n,LOW:t},yt=r,yt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Mt,ov;function Xd(){if(ov)return Mt;ov=1;var e=Qr(),r=Jr(),n=Wd(),t=new r(1),i=new e(t.buffer),a=n.HIGH,o=n.LOW;function s(u,l){return i[a]=u,i[o]=l,t[0]}return Mt=s,Mt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Lt,sv;function Be(){if(sv)return Lt;sv=1;var e=Xd();return Lt=e,Lt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Nt,uv;function tr(){if(uv)return Nt;uv=1;var e=Number.POSITIVE_INFINITY;return Nt=e,Nt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var It,lv;function Kd(){return lv||(lv=1,It=Number),It}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Et,fv;function Vd(){if(fv)return Et;fv=1;var e=Kd();return Et=e,Et}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var At,vv;function fr(){if(vv)return At;vv=1;var e=Vd(),r=e.NEGATIVE_INFINITY;return At=r,At}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var St,cv;function Hr(){if(cv)return St;cv=1;var e=1023;return St=e,St}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Pt,dv;function Yd(){if(dv)return Pt;dv=1;var e=1023;return Pt=e,Pt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Tt,hv;function jd(){if(hv)return Tt;hv=1;var e=-1023;return Tt=e,Tt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var kt,mv;function Qd(){if(mv)return kt;mv=1;var e=-1074;return kt=e,kt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ft,pv;function Jd(){if(pv)return Ft;pv=1;var e=tr(),r=fr();function n(t){return t===e||t===r}return Ft=n,Ft}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ot,_v;function xr(){if(_v)return Ot;_v=1;var e=Jd();return Ot=e,Ot}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Dt,gv;function Zd(){if(gv)return Dt;gv=1;var e=2147483648;return Dt=e,Dt}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ct,$v;function zd(){if($v)return Ct;$v=1;var e=typeof Object.defineProperty=="function"?Object.defineProperty:null;return Ct=e,Ct}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Bt,wv;function xd(){if(wv)return Bt;wv=1;var e=zd();function r(){try{return e({},"x",{}),!0}catch{return!1}}return Bt=r,Bt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ht,qv;function rh(){if(qv)return Ht;qv=1;var e=Object.defineProperty;return Ht=e,Ht}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Gt,bv;function v8(){if(bv)return Gt;bv=1;function e(r){return typeof r=="number"}return Gt=e,Gt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ut,Rv;function c8(){if(Rv)return Ut;Rv=1;function e(t){return t[0]==="-"}function r(t){var i="",a;for(a=0;a<t;a++)i+="0";return i}function n(t,i,a){var o=!1,s=i-t.length;return s<0||(e(t)&&(o=!0,t=t.substr(1)),t=a?t+r(s):r(s)+t,o&&(t="-"+t)),t}return Ut=n,Ut}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Wt,yv;function eh(){if(yv)return Wt;yv=1;var e=v8(),r=c8(),n=String.prototype.toLowerCase,t=String.prototype.toUpperCase;function i(a){var o,s,u;switch(a.specifier){case"b":o=2;break;case"o":o=8;break;case"x":case"X":o=16;break;case"d":case"i":case"u":default:o=10;break}if(s=a.arg,u=parseInt(s,10),!isFinite(u)){if(!e(s))throw new Error("invalid integer. Value: "+s);u=0}return u<0&&(a.specifier==="u"||o!==10)&&(u=4294967295+u+1),u<0?(s=(-u).toString(o),a.precision&&(s=r(s,a.precision,a.padRight)),s="-"+s):(s=u.toString(o),!u&&!a.precision?s="":a.precision&&(s=r(s,a.precision,a.padRight)),a.sign&&(s=a.sign+s)),o===16&&(a.alternate&&(s="0x"+s),s=a.specifier===t.call(a.specifier)?t.call(s):n.call(s)),o===8&&a.alternate&&s.charAt(0)!=="0"&&(s="0"+s),s}return Wt=i,Wt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Xt,Mv;function nh(){if(Mv)return Xt;Mv=1;function e(r){return typeof r=="string"}return Xt=e,Xt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Kt,Lv;function th(){if(Lv)return Kt;Lv=1;var e=Math.abs,r=String.prototype.toLowerCase,n=String.prototype.toUpperCase,t=String.prototype.replace,i=/e\+(\d)$/,a=/e-(\d)$/,o=/^(\d+)$/,s=/^(\d+)e/,u=/\.0$/,l=/\.0*e/,f=/(\..*[^0])0*e/;function v(d,p){var m,h;switch(p.specifier){case"e":case"E":h=d.toExponential(p.precision);break;case"f":case"F":h=d.toFixed(p.precision);break;case"g":case"G":e(d)<1e-4?(m=p.precision,m>0&&(m-=1),h=d.toExponential(m)):h=d.toPrecision(p.precision),p.alternate||(h=t.call(h,f,"$1e"),h=t.call(h,l,"e"),h=t.call(h,u,""));break;default:throw new Error("invalid double notation. Value: "+p.specifier)}return h=t.call(h,i,"e+0$1"),h=t.call(h,a,"e-0$1"),p.alternate&&(h=t.call(h,o,"$1."),h=t.call(h,s,"$1.e")),d>=0&&p.sign&&(h=p.sign+h),h=p.specifier===n.call(p.specifier)?n.call(h):r.call(h),h}return Kt=v,Kt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Vt,Nv;function ih(){if(Nv)return Vt;Nv=1;function e(n){var t="",i;for(i=0;i<n;i++)t+=" ";return t}function r(n,t,i){var a=t-n.length;return a<0||(n=i?n+e(a):e(a)+n),n}return Vt=r,Vt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Yt,Iv;function ah(){if(Iv)return Yt;Iv=1;var e=eh(),r=nh(),n=v8(),t=th(),i=ih(),a=c8(),o=String.fromCharCode,s=Array.isArray;function u(v){return v!==v}function l(v){var d={};return d.specifier=v.specifier,d.precision=v.precision===void 0?1:v.precision,d.width=v.width,d.flags=v.flags||"",d.mapping=v.mapping,d}function f(v){var d,p,m,h,c,_,q,R,w,b;if(!s(v))throw new TypeError("invalid argument. First argument must be an array. Value: `"+v+"`.");for(_="",q=1,w=0;w<v.length;w++)if(m=v[w],r(m))_+=m;else{if(d=m.precision!==void 0,m=l(m),!m.specifier)throw new TypeError("invalid argument. Token is missing `specifier` property. Index: `"+w+"`. Value: `"+m+"`.");for(m.mapping&&(q=m.mapping),p=m.flags,b=0;b<p.length;b++)switch(h=p.charAt(b),h){case" ":m.sign=" ";break;case"+":m.sign="+";break;case"-":m.padRight=!0,m.padZeros=!1;break;case"0":m.padZeros=p.indexOf("-")<0;break;case"#":m.alternate=!0;break;default:throw new Error("invalid flag: "+h)}if(m.width==="*"){if(m.width=parseInt(arguments[q],10),q+=1,u(m.width))throw new TypeError("the argument for * width at position "+q+" is not a number. Value: `"+m.width+"`.");m.width<0&&(m.padRight=!0,m.width=-m.width)}if(d&&m.precision==="*"){if(m.precision=parseInt(arguments[q],10),q+=1,u(m.precision))throw new TypeError("the argument for * precision at position "+q+" is not a number. Value: `"+m.precision+"`.");m.precision<0&&(m.precision=1,d=!1)}switch(m.arg=arguments[q],m.specifier){case"b":case"o":case"x":case"X":case"d":case"i":case"u":d&&(m.padZeros=!1),m.arg=e(m);break;case"s":m.maxWidth=d?m.precision:-1,m.arg=String(m.arg);break;case"c":if(!u(m.arg)){if(c=parseInt(m.arg,10),c<0||c>127)throw new Error("invalid character code. Value: "+m.arg);m.arg=u(c)?String(m.arg):o(c)}break;case"e":case"E":case"f":case"F":case"g":case"G":if(d||(m.precision=6),R=parseFloat(m.arg),!isFinite(R)){if(!n(m.arg))throw new Error("invalid floating-point number. Value: "+_);R=m.arg,m.padZeros=!1}m.arg=t(R,m);break;default:throw new Error("invalid specifier: "+m.specifier)}m.maxWidth>=0&&m.arg.length>m.maxWidth&&(m.arg=m.arg.substring(0,m.maxWidth)),m.padZeros?m.arg=a(m.arg,m.width||m.precision,m.padRight):m.width&&(m.arg=i(m.arg,m.width,m.padRight)),_+=m.arg||"",q+=1}return _}return Yt=f,Yt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var jt,Ev;function oh(){if(Ev)return jt;Ev=1;var e=ah();return jt=e,jt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Qt,Av;function sh(){if(Av)return Qt;Av=1;var e=/%(?:([1-9]\d*)\$)?([0 +\-#]*)(\*|\d+)?(?:(\.)(\*|\d+)?)?[hlL]?([%A-Za-z])/g;function r(t){var i={mapping:t[1]?parseInt(t[1],10):void 0,flags:t[2],width:t[3],precision:t[5],specifier:t[6]};return t[4]==="."&&t[5]===void 0&&(i.precision="1"),i}function n(t){var i,a,o,s;for(a=[],s=0,o=e.exec(t);o;)i=t.slice(s,e.lastIndex-o[0].length),i.length&&a.push(i),o[6]==="%"?a.push("%"):a.push(r(o)),s=e.lastIndex,o=e.exec(t);return i=t.slice(s),i.length&&a.push(i),a}return Qt=n,Qt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Jt,Sv;function uh(){if(Sv)return Jt;Sv=1;var e=sh();return Jt=e,Jt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Zt,Pv;function lh(){if(Pv)return Zt;Pv=1;function e(r){return typeof r=="string"}return Zt=e,Zt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var zt,Tv;function fh(){if(Tv)return zt;Tv=1;var e=oh(),r=uh(),n=lh();function t(i){var a,o;if(!n(i))throw new TypeError(t("invalid argument. First argument must be a string. Value: `%s`.",i));for(a=[r(i)],o=1;o<arguments.length;o++)a.push(arguments[o]);return e.apply(null,a)}return zt=t,zt}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var xt,kv;function vh(){if(kv)return xt;kv=1;var e=fh();return xt=e,xt}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ri,Fv;function ch(){if(Fv)return ri;Fv=1;var e=vh(),r=Object.prototype,n=r.toString,t=r.__defineGetter__,i=r.__defineSetter__,a=r.__lookupGetter__,o=r.__lookupSetter__;function s(u,l,f){var v,d,p,m;if(typeof u!="object"||u===null||n.call(u)==="[object Array]")throw new TypeError(e("invalid argument. First argument must be an object. Value: `%s`.",u));if(typeof f!="object"||f===null||n.call(f)==="[object Array]")throw new TypeError(e("invalid argument. Property descriptor must be an object. Value: `%s`.",f));if(d="value"in f,d&&(a.call(u,l)||o.call(u,l)?(v=u.__proto__,u.__proto__=r,delete u[l],u[l]=f.value,u.__proto__=v):u[l]=f.value),p="get"in f,m="set"in f,d&&(p||m))throw new Error("invalid argument. Cannot specify one or more accessors and a value or writable attribute in the property descriptor.");return p&&t&&t.call(u,l,f.get),m&&i&&i.call(u,l,f.set),u}return ri=s,ri}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ei,Ov;function dh(){if(Ov)return ei;Ov=1;var e=xd(),r=rh(),n=ch(),t;return e()?t=r:t=n,ei=t,ei}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ni,Dv;function hh(){if(Dv)return ni;Dv=1;var e=dh();function r(n,t,i){e(n,t,{configurable:!1,enumerable:!1,writable:!1,value:i})}return ni=r,ni}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ti,Cv;function vr(){if(Cv)return ti;Cv=1;var e=hh();return ti=e,ti}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ii,Bv;function mh(){if(Bv)return ii;Bv=1;var e=Zr(),r,n,t;return e===!0?(n=1,t=0):(n=0,t=1),r={HIGH:n,LOW:t},ii=r,ii}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ai,Hv;function d8(){if(Hv)return ai;Hv=1;var e=Qr(),r=Jr(),n=mh(),t=new r(1),i=new e(t.buffer),a=n.HIGH,o=n.LOW;function s(u,l,f,v){return t[0]=u,l[v]=i[a],l[v+f]=i[o],l}return ai=s,ai}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var oi,Gv;function ph(){if(Gv)return oi;Gv=1;var e=d8();function r(n){return e(n,[0,0],1,0)}return oi=r,oi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var si,Uv;function _l(){if(Uv)return si;Uv=1;var e=vr(),r=ph(),n=d8();return e(r,"assign",n),si=r,si}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ui,Wv;function _h(){if(Wv)return ui;Wv=1;var e=Zd(),r=Tr(),n=_l(),t=_r(),i=Be(),a=[0,0];function o(s,u){var l,f;return n.assign(s,a,1,0),l=a[0],l&=r,f=t(u),f&=e,l|=f,i(l,a[1])}return ui=o,ui}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var li,Xv;function gl(){if(Xv)return li;Xv=1;var e=_h();return li=e,li}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var fi,Kv;function Gr(){if(Kv)return fi;Kv=1;var e=22250738585072014e-324;return fi=e,fi}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var vi,Vv;function gh(){if(Vv)return vi;Vv=1;function e(r){return Math.abs(r)}return vi=e,vi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ci,Yv;function J(){if(Yv)return ci;Yv=1;var e=gh();return ci=e,ci}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var di,jv;function h8(){if(jv)return di;jv=1;var e=Gr(),r=xr(),n=X(),t=J(),i=4503599627370496;function a(o,s,u,l){return n(o)||r(o)?(s[l]=o,s[l+u]=0,s):o!==0&&t(o)<e?(s[l]=o*i,s[l+u]=-52,s):(s[l]=o,s[l+u]=0,s)}return di=a,di}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var hi,Qv;function $h(){if(Qv)return hi;Qv=1;var e=h8();function r(n){return e(n,[0,0],1,0)}return hi=r,hi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var mi,Jv;function wh(){if(Jv)return mi;Jv=1;var e=vr(),r=$h(),n=h8();return e(r,"assign",n),mi=r,mi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var pi,Zv;function qh(){if(Zv)return pi;Zv=1;var e=_r(),r=ce(),n=Hr();function t(i){var a=e(i);return a=(a&r)>>>20,a-n|0}return pi=t,pi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _i,zv;function bh(){if(zv)return _i;zv=1;var e=qh();return _i=e,_i}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var gi,xv;function Rh(){if(xv)return gi;xv=1;var e=tr(),r=fr(),n=Hr(),t=Yd(),i=jd(),a=Qd(),o=X(),s=xr(),u=gl(),l=wh().assign,f=bh(),v=_l(),d=Be(),p=2220446049250313e-31,m=2148532223,h=[0,0],c=[0,0];function _(q,R){var w,b;return R===0||q===0||o(q)||s(q)?q:(l(q,h,1,0),q=h[0],R+=h[1],R+=f(q),R<a?u(0,q):R>t?q<0?r:e:(R<=i?(R+=52,b=p):b=1,v.assign(q,c,1,0),w=c[0],w&=m,w|=R+n<<20,b*d(w,c[1])))}return gi=_,gi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $i,r2;function re(){if(r2)return $i;r2=1;var e=Rh();return $i=e,$i}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var wi,e2;function yh(){if(e2)return wi;e2=1;function e(r,n){var t,i;for(t=[],i=0;i<n;i++)t.push(r);return t}return wi=e,wi}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qi,n2;function Mh(){if(n2)return qi;n2=1;var e=yh();return qi=e,qi}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var bi,t2;function Lh(){if(t2)return bi;t2=1;var e=Mh();function r(n){return e(0,n)}return bi=r,bi}/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ri,i2;function Nh(){if(i2)return Ri;i2=1;var e=Lh();return Ri=e,Ri}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/k_rem_pio2.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var yi,a2;function Ih(){if(a2)return yi;a2=1;var e=yr(),r=re(),n=Nh(),t=[10680707,7228996,1387004,2578385,16069853,12639074,9804092,4427841,16666979,11263675,12935607,2387514,4345298,14681673,3074569,13734428,16653803,1880361,10960616,8533493,3062596,8710556,7349940,6258241,3772886,3769171,3798172,8675211,12450088,3874808,9961438,366607,15675153,9132554,7151469,3571407,2607881,12013382,4155038,6285869,7677882,13102053,15825725,473591,9065106,15363067,6271263,9264392,5636912,4652155,7056368,13614112,10155062,1944035,9527646,15080200,6658437,6231200,6832269,16767104,5075751,3212806,1398474,7579849,6349435,12618859],i=[1.570796251296997,7549789415861596e-23,5390302529957765e-30,3282003415807913e-37,1270655753080676e-44,12293330898111133e-52,27337005381646456e-60,21674168387780482e-67],a=16777216,o=5960464477539063e-23,s=n(20),u=n(20),l=n(20),f=n(20);function v(p,m,h,c,_,q,R,w,b){var E,N,A,I,M,g,$,y,L;for(I=q,L=c[h],y=h,M=0;y>0;M++)N=o*L|0,f[M]=L-a*N|0,L=c[y-1]+N,y-=1;if(L=r(L,_),L-=8*e(L*.125),$=L|0,L-=$,A=0,_>0?(M=f[h-1]>>24-_,$+=M,f[h-1]-=M<<24-_,A=f[h-1]>>23-_):_===0?A=f[h-1]>>23:L>=.5&&(A=2),A>0){for($+=1,E=0,M=0;M<h;M++)y=f[M],E===0?y!==0&&(E=1,f[M]=16777216-y):f[M]=16777215-y;if(_>0)switch(_){case 1:f[h-1]&=8388607;break;case 2:f[h-1]&=4194303;break}A===2&&(L=1-L,E!==0&&(L-=r(1,_)))}if(L===0){for(y=0,M=h-1;M>=q;M--)y|=f[M];if(y===0){for(g=1;f[q-g]===0;g++);for(M=h+1;M<=h+g;M++){for(b[w+M]=t[R+M],N=0,y=0;y<=w;y++)N+=p[y]*b[w+(M-y)];c[M]=N}return h+=g,v(p,m,h,c,_,q,R,w,b)}for(h-=1,_-=24;f[h]===0;)h-=1,_-=24}else L=r(L,-_),L>=a?(N=o*L|0,f[h]=L-a*N|0,h+=1,_+=24,f[h]=N):f[h]=L|0;for(N=r(1,_),M=h;M>=0;M--)c[M]=N*f[M],N*=o;for(M=h;M>=0;M--){for(N=0,g=0;g<=I&&g<=h-M;g++)N+=i[g]*c[M+g];l[h-M]=N}for(N=0,M=h;M>=0;M--)N+=l[M];for(A===0?m[0]=N:m[0]=-N,N=l[0]-N,M=1;M<=h;M++)N+=l[M];return A===0?m[1]=N:m[1]=-N,$&7}function d(p,m,h,c){var _,q,R,w,b,E,N,A,I;for(q=4,w=c-1,R=(h-3)/24|0,R<0&&(R=0),E=h-24*(R+1),A=R-w,I=w+q,N=0;N<=I;N++)A<0?s[N]=0:s[N]=t[A],A+=1;for(N=0;N<=q;N++){for(_=0,A=0;A<=w;A++)_+=p[A]*s[w+(N-A)];u[N]=_}return b=q,v(p,m,b,u,E,q,R,w,s)}return yi=d,yi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Mi,o2;function Eh(){if(o2)return Mi;o2=1;var e=Math.round;return Mi=e,Mi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Li,s2;function m8(){if(s2)return Li;s2=1;var e=Eh();return Li=e,Li}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/k_rem_pio2.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Ni,u2;function Ah(){if(u2)return Ni;u2=1;var e=m8(),r=_r(),n=.6366197723675814,t=1.5707963267341256,i=6077100506506192e-26,a=6077100506303966e-26,o=20222662487959506e-37,s=20222662487111665e-37,u=84784276603689e-45,l=2047;function f(v,d,p){var m,h,c,_,q,R,w;return h=e(v*n),_=v-h*t,q=h*i,w=d>>20|0,p[0]=_-q,m=r(p[0]),R=w-(m>>20&l),R>16&&(c=_,q=h*a,_=c-q,q=h*o-(c-_-q),p[0]=_-q,m=r(p[0]),R=w-(m>>20&l),R>49&&(c=_,q=h*s,_=c-q,q=h*u-(c-_-q),p[0]=_-q)),p[1]=_-p[0]-q,h}return Ni=f,Ni}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_rem_pio2.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
*
* Optimized by Bruce D. Evans.
* ```
*/var Ii,l2;function Sh(){if(l2)return Ii;l2=1;var e=Tr(),r=ce(),n=f8(),t=_r(),i=Ud(),a=Be(),o=Ih(),s=Ah(),u=0,l=16777216,f=1.5707963267341256,v=6077100506506192e-26,d=2*v,p=3*v,m=4*v,h=598523,c=1072243195,_=1073928572,q=1074752122,R=1074977148,w=1075183036,b=1075388923,E=1075594811,N=1094263291,A=[0,0,0],I=[0,0];function M(g,$){var y,L,F,S,O,T,k,P;if(F=t(g)|0,S=F&e|0,S<=c)return $[0]=g,$[1]=0,0;if(S<=q)return(S&n)===h?s(g,S,$):S<=_?F>0?(P=g-f,$[0]=P-v,$[1]=P-$[0]-v,1):(P=g+f,$[0]=P+v,$[1]=P-$[0]+v,-1):F>0?(P=g-2*f,$[0]=P-d,$[1]=P-$[0]-d,2):(P=g+2*f,$[0]=P+d,$[1]=P-$[0]+d,-2);if(S<=E)return S<=w?S===R?s(g,S,$):F>0?(P=g-3*f,$[0]=P-p,$[1]=P-$[0]-p,3):(P=g+3*f,$[0]=P+p,$[1]=P-$[0]+p,-3):S===b?s(g,S,$):F>0?(P=g-4*f,$[0]=P-m,$[1]=P-$[0]-m,4):(P=g+4*f,$[0]=P+m,$[1]=P-$[0]+m,-4);if(S<N)return s(g,S,$);if(S>=r)return $[0]=NaN,$[1]=NaN,0;for(y=i(g),L=(S>>20)-1046,P=a(S-(L<<20|0),y),T=0;T<2;T++)A[T]=P|0,P=(P-A[T])*l;for(A[2]=P,O=3;A[O-1]===u;)O-=1;return k=o(A,I,L,O,1),F<0?($[0]=-I[0],$[1]=-I[1],-k):($[0]=I[0],$[1]=I[1],k)}return Ii=M,Ii}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ei,f2;function $l(){if(f2)return Ei;f2=1;var e=Sh();return Ei=e,Ei}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_tan.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Ai,v2;function Ph(){if(v2)return Ai;v2=1;var e=_r(),r=Bd(),n=$l(),t=Tr(),i=ce(),a=[0,0],o=1072243195,s=1044381696;function u(l){var f,v;return f=e(l),f&=t,f<=o?f<s?l:r(l,0,1):f>=i?NaN:(v=n(l,a),r(a[0],a[1],1-((v&1)<<1)))}return Ai=u,Ai}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Si,c2;function Th(){if(c2)return Si;c2=1;var e=Ph();return Si=e,Si}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Pi,d2;function Ar(){if(d2)return Pi;d2=1;var e=3.141592653589793;return Pi=e,Pi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ti,h2;function kh(){if(h2)return Ti;h2=1;var e=Zr(),r;return e===!0?r=1:r=0,Ti=r,Ti}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ki,m2;function Fh(){if(m2)return ki;m2=1;var e=Qr(),r=Jr(),n=kh(),t=new r(1),i=new e(t.buffer);function a(o,s){return t[0]=o,i[n]=s>>>0,t[0]}return ki=a,ki}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Fi,p2;function de(){if(p2)return Fi;p2=1;var e=Fh();return Fi=e,Fi}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Oi,_2;function Oh(){if(_2)return Oi;_2=1;function e(r){return r===0?.3999999999940942:.3999999999940942+r*(.22222198432149784+r*.15313837699209373)}return Oi=e,Oi}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Di,g2;function Dh(){if(g2)return Di;g2=1;function e(r){return r===0?.6666666666666735:.6666666666666735+r*(.2857142874366239+r*(.1818357216161805+r*.14798198605116586))}return Di=e,Di}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_log.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Ci,$2;function Ch(){if($2)return Ci;$2=1;var e=_r(),r=de(),n=X(),t=Hr(),i=fr(),a=Oh(),o=Dh(),s=.6931471803691238,u=19082149292705877e-26,l=0x40000000000000,f=.3333333333333333,v=1048575,d=2146435072,p=1048576,m=1072693248;function h(c){var _,q,R,w,b,E,N,A,I,M,g,$;return c===0?i:n(c)||c<0?NaN:(q=e(c),b=0,q<p&&(b-=54,c*=l,q=e(c)),q>=d?c+c:(b+=(q>>20)-t|0,q&=v,A=q+614244&1048576|0,c=r(c,q|A^m),b+=A>>20|0,N=c-1,(v&2+q)<3?N===0?b===0?0:b*s+b*u:(E=N*N*(.5-f*N),b===0?N-E:b*s-(E-b*u-N)):(M=N/(2+N),$=M*M,A=q-398458|0,g=$*$,I=440401-q|0,w=g*a(g),R=$*o(g),A|=I,E=R+w,A>0?(_=.5*N*N,b===0?N-(_-M*(_+E)):b*s-(_-(M*(_+E)+b*u)-N)):b===0?N-M*(N-E):b*s-(M*(N-E)-b*u-N))))}return Ci=h,Ci}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Bi,w2;function rr(){if(w2)return Bi;w2=1;var e=Ch();return Bi=e,Bi}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Hi,q2;function Bh(){if(q2)return Hi;q2=1;function e(r){return r===0?.08333333333333333:.08333333333333333+r*(-.008333333333333333+r*(.003968253968253968+r*(-.004166666666666667+r*(.007575757575757576+r*(-.021092796092796094+r*(.08333333333333333+r*-.4432598039215686))))))}return Hi=e,Hi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_53_0/libs/math/doc/sf_and_dist/html/math_toolkit/special/sf_gamma/digamma.html}. The implementation follows the original but has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Gi,b2;function Hh(){if(b2)return Gi;b2=1;var e=rr(),r=Bh();function n(t){var i,a;return t-=1,i=e(t)+1/(2*t),a=1/(t*t),i-a*r(a)}return Gi=n,Gi}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ui,R2;function Gh(){if(R2)return Ui;R2=1;function e(r){var n,t,i;return r===0?.25479851061131553:(r<0?n=-r:n=r,n<=1?(t=.25479851061131553+r*(-.3255503118680449+r*(-.6503185377089651+r*(-.28919126444774784+r*(-.04525132144873906+r*(-.002071332116774595+r*0))))),i=1+r*(2.076711702373047+r*(1.4606242909763516+r*(.43593529692665967+r*(.054151797245674226+r*(.0021284987017821146+r*-5578984132167551e-22)))))):(r=1/r,t=0+r*(-.002071332116774595+r*(-.04525132144873906+r*(-.28919126444774784+r*(-.6503185377089651+r*(-.3255503118680449+r*.25479851061131553))))),i=-5578984132167551e-22+r*(.0021284987017821146+r*(.054151797245674226+r*(.43593529692665967+r*(1.4606242909763516+r*(2.076711702373047+r*1)))))),t/i)}return Ui=e,Ui}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Wi,y2;function Uh(){if(y2)return Wi;y2=1;var e=Gh(),r=1569415565/1073741824,n=381566830/1073741824/1073741824,t=9016312093258695e-35,i=.9955816268920898;function a(o){var s,u;return s=o-r,s-=n,s-=t,u=e(o-1),s*i+s*u}return Wi=a,Wi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/digamma.hpp}. The implementation follows the original but has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Xi,M2;function Wh(){if(M2)return Xi;M2=1;var e=X(),r=yr(),n=Th(),t=Ar(),i=Hh(),a=Uh(),o=10;function s(u){var l,f;if(e(u)||u===0)return NaN;if(u<=-1){if(u=1-u,l=u-r(u),l>.5&&(l-=1),l===0)return NaN;f=t/n(t*l)}else f=0;if(u>=o)return f+=i(u),f;for(;u>2;)u-=1,f+=1/u;for(;u<1;)f-=1/u,u+=1;return f+=a(u),f}return Xi=s,Xi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ki,L2;function Xh(){if(L2)return Ki;L2=1;var e=Wh();return Ki=e,Ki}var Kh=Xh(),N2=Mr(Kh);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Vi,I2;function Vh(){if(I2)return Vi;I2=1;var e=.34657359027997264;return Vi=e,Vi}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Yi,E2;function Yh(){if(E2)return Yi;E2=1;function e(r){return r===0?-.03333333333333313:-.03333333333333313+r*(.0015873015872548146+r*(-793650757867488e-19+r*(4008217827329362e-21+r*-20109921818362437e-23)))}return Yi=e,Yi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FDLIBM]{@link http://www.netlib.org/fdlibm/s_expm1.c} and [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/s_expm1.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var ji,A2;function jh(){if(A2)return ji;A2=1;var e=X(),r=_r(),n=de(),t=Be(),i=tr(),a=fr(),o=Hr(),s=Vh(),u=Yh(),l=709.782712893384,f=.6931471803691238,v=19082149292705877e-26,d=1.4426950408889634,p=38.816242111356935,m=1.0397207708399179;function h(c){var _,q,R,w,b,E,N,A,I,M,g,$,y;if(c===i||e(c))return c;if(c===a)return-1;if(c===0)return c;if(c<0?(R=!0,A=-c):(R=!1,A=c),A>=p){if(R)return-1;if(A>=l)return i}if(E=r(A)|0,A>s)A<m?R?(w=c+f,b=-v,y=-1):(w=c-f,b=v,y=1):(R?y=d*c-.5:y=d*c+.5,y|=0,g=y,w=c-g*f,b=g*v),c=w-b,M=w-c-b;else{if(E<1016070144)return c;y=0}return _=.5*c,I=c*_,N=1+I*u(I),g=3-N*_,$=I*((N-g)/(6-c*g)),y===0?c-(c*$-I):(q=t(o+y<<20,0),$=c*($-M)-M,$-=I,y===-1?.5*(c-$)-.5:y===1?c<-.25?-2*($-(c+.5)):1+2*(c-$):y<=-2||y>56?(A=1-($-c),y===1024?(w=r(A)+(y<<20)|0,A=n(A,w)):A*=q,A-1):(g=1,y<20?(w=1072693248-(2097152>>y)|0,g=n(g,w),A=g-($-c)):(w=o-y<<20|0,g=n(g,w),A=c-($+g),A+=1),A*=q,A))}return ji=h,ji}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Qi,S2;function ee(){if(S2)return Qi;S2=1;var e=jh();return Qi=e,Qi}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ji,P2;function Qh(){if(P2)return Ji;P2=1;function e(r){return r===0?.6666666666666735:.6666666666666735+r*(.3999999999940942+r*(.2857142874366239+r*(.22222198432149784+r*(.1818357216161805+r*(.15313837699209373+r*.14798198605116586)))))}return Ji=e,Ji}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FDLIBM]{@link http://www.netlib.org/fdlibm/s_log1p.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Zi,T2;function Jh(){if(T2)return Zi;T2=1;var e=X(),r=_r(),n=de(),t=tr(),i=fr(),a=Hr(),o=Qh(),s=.6931471803691238,u=19082149292705877e-26,l=.41421356237309503,f=-.2928932188134525,v=1862645149230957e-24,d=5551115123125783e-32,p=9007199254740992,m=.6666666666666666;function h(c){var _,q,R,w,b,E,N,A,I,M;if(c<-1||e(c))return NaN;if(c===-1)return i;if(c===t||c===0)return c;if(c<0?R=-c:R=c,M=1,R<l){if(R<v)return R<d?c:c-c*c*.5;c>f&&(M=0,w=c,q=1)}return M!==0&&(R<p?(I=1+c,q=r(I),M=(q>>20)-a,M>0?b=1-(I-c):b=c-(I-1),b/=I):(I=c,q=r(I),M=(q>>20)-a,b=0),q&=1048575,q<434334?I=n(I,q|1072693248):(M+=1,I=n(I,q|1071644672),q=1048576-q>>2),w=I-1),_=.5*w*w,q===0?w===0?(b+=M*u,M*s+b):(A=_*(1-m*w),M*s-(A-(M*u+b)-w)):(E=w/(2+w),N=E*E,A=N*o(N),M===0?w-(_-E*(_+A)):M*s-(_-(E*(_+A)+(M*u+b))-w))}return Zi=h,Zi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var zi,k2;function qr(){if(k2)return zi;k2=1;var e=Jh();return zi=e,zi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var xi,F2;function Zh(){if(F2)return xi;F2=1;var e=Math.sqrt;return xi=e,xi}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ra,O2;function Z(){if(O2)return ra;O2=1;var e=Zh();return ra=e,ra}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ea,D2;function p8(){if(D2)return ea;D2=1;var e=.7853981633974483;return ea=e,ea}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var na,C2;function zh(){if(C2)return na;C2=1;function e(r){var n,t,i;return r===0?.16666666666666713:(r<0?n=-r:n=r,n<=1?(t=-8.198089802484825+r*(19.562619833175948+r*(-16.262479672107002+r*(5.444622390564711+r*(-.6019598008014124+r*.004253011369004428)))),i=-49.18853881490881+r*(139.51056146574857+r*(-147.1791292232726+r*(70.49610280856842+r*(-14.740913729888538+r*1))))):(r=1/r,t=.004253011369004428+r*(-.6019598008014124+r*(5.444622390564711+r*(-16.262479672107002+r*(19.562619833175948+r*-8.198089802484825)))),i=1+r*(-14.740913729888538+r*(70.49610280856842+r*(-147.1791292232726+r*(139.51056146574857+r*-49.18853881490881))))),t/i)}return na=e,na}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ta,B2;function xh(){if(B2)return ta;B2=1;function e(r){var n,t,i;return r===0?.08333333333333809:(r<0?n=-r:n=r,n<=1?(t=28.536655482610616+r*(-25.56901049652825+r*(6.968710824104713+r*(-.5634242780008963+r*.002967721961301243))),i=342.43986579130785+r*(-383.8770957603691+r*(147.0656354026815+r*(-21.947795316429207+r*1)))):(r=1/r,t=.002967721961301243+r*(-.5634242780008963+r*(6.968710824104713+r*(-25.56901049652825+r*28.536655482610616))),i=1+r*(-21.947795316429207+r*(147.0656354026815+r*(-383.8770957603691+r*342.43986579130785)))),t/i)}return ta=e,ta}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C code, long comment, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright 1984, 1995, 2000 by Stephen L. Moshier
*
* Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
*
* Stephen L. Moshier
* moshier@na-net.ornl.gov
* ```
*/var ia,H2;function rm(){if(H2)return ia;H2=1;var e=X(),r=Z(),n=p8(),t=zh(),i=xh(),a=6123233995736766e-32;function o(s){var u,l,f,v,d;if(e(s))return NaN;if(s>0?f=s:(u=!0,f=-s),f>1)return NaN;if(f>.625)l=1-f,v=l*i(l),l=r(l+l),d=n-l,l=l*v-a,d-=l,d+=n;else{if(f<1e-8)return s;l=f*f,d=l*t(l),d=f*d+f}return u?-d:d}return ia=o,ia}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var aa,G2;function wl(){if(G2)return aa;G2=1;var e=rm();return aa=e,aa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var oa,U2;function em(){if(U2)return oa;U2=1;var e=Math.ceil;return oa=e,oa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var sa,W2;function nm(){if(W2)return sa;W2=1;var e=em();return sa=e,sa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ua,X2;function tm(){if(X2)return ua;X2=1;var e=yr(),r=nm();function n(t){return t<0?r(t):e(t)}return ua=n,ua}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var la,K2;function ql(){if(K2)return la;K2=1;var e=tm();return la=e,la}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var fa,V2;function im(){if(V2)return fa;V2=1;function e(r){return r===0?.16666666666666602:.16666666666666602+r*(-.0027777777777015593+r*(6613756321437934e-20+r*(-16533902205465252e-22+r*41381367970572385e-24)))}return fa=e,fa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyrights, licenses, and long comment were part of the original implementation available as part of [Go]{@link https://github.com/golang/go/blob/cb07765045aed5104a3df31507564ac99e6ddce8/src/math/exp.go}, which in turn was based on an implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_exp.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (c) 2009 The Go Authors. All rights reserved.
*
* Redistribution and use in source and binary forms, with or without
* modification, are permitted provided that the following conditions are
* met:
*
*    * Redistributions of source code must retain the above copyright
* notice, this list of conditions and the following disclaimer.
*    * Redistributions in binary form must reproduce the above
* copyright notice, this list of conditions and the following disclaimer
* in the documentation and/or other materials provided with the
* distribution.
*    * Neither the name of Google Inc. nor the names of its
* contributors may be used to endorse or promote products derived from
* this software without specific prior written permission.
*
* THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
* "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
* LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
* A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
* OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
* SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
* LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
* DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
* THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
* (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
* OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
* ```
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var va,Y2;function am(){if(Y2)return va;Y2=1;var e=re(),r=im();function n(t,i,a){var o,s,u,l;return o=t-i,s=o*o,u=o-s*r(s),l=1-(i-o*u/(2-u)-t),e(l,a)}return va=n,va}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyrights, licenses, and long comment were part of the original implementation available as part of [Go]{@link https://github.com/golang/go/blob/cb07765045aed5104a3df31507564ac99e6ddce8/src/math/exp.go}, which in turn was based on an implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_exp.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (c) 2009 The Go Authors. All rights reserved.
*
* Redistribution and use in source and binary forms, with or without
* modification, are permitted provided that the following conditions are
* met:
*
*    * Redistributions of source code must retain the above copyright
* notice, this list of conditions and the following disclaimer.
*    * Redistributions in binary form must reproduce the above
* copyright notice, this list of conditions and the following disclaimer
* in the documentation and/or other materials provided with the
* distribution.
*    * Neither the name of Google Inc. nor the names of its
* contributors may be used to endorse or promote products derived from
* this software without specific prior written permission.
*
* THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
* "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
* LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
* A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
* OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
* SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
* LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
* DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
* THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
* (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
* OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
* ```
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var ca,j2;function om(){if(j2)return ca;j2=1;var e=X(),r=ql(),n=fr(),t=tr(),i=am(),a=.6931471803691238,o=19082149292705877e-26,s=1.4426950408889634,u=709.782712893384,l=-745.1332191019411,f=1/(1<<28),v=-f;function d(p){var m,h,c;return e(p)||p===t?p:p===n?0:p>u?t:p<l?0:p>v&&p<f?1+p:(p<0?c=r(s*p-.5):c=r(s*p+.5),m=p-c*a,h=c*o,i(m,h,c))}return ca=d,ca}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var da,Q2;function ir(){if(Q2)return da;Q2=1;var e=om();return da=e,da}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ha,J2;function sm(){if(J2)return ha;J2=1;var e=yr();function r(n){return e(n)===n}return ha=r,ha}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ma,Z2;function ne(){if(Z2)return ma;Z2=1;var e=sm();return ma=e,ma}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var pa,z2;function um(){if(z2)return pa;z2=1;var e=ne();function r(n){return e(n/2)}return pa=r,pa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _a,x2;function lm(){if(x2)return _a;x2=1;var e=um();return _a=e,_a}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ga,rc;function fm(){if(rc)return ga;rc=1;var e=lm();function r(n){return n>0?e(n-1):e(n+1)}return ga=r,ga}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $a,ec;function bl(){if(ec)return $a;ec=1;var e=fm();return $a=e,$a}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var wa,nc;function vm(){if(nc)return wa;nc=1;function e(r){return r|0}return wa=e,wa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qa,tc;function _8(){if(tc)return qa;tc=1;var e=vm();return qa=e,qa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var ba,ic;function cm(){if(ic)return ba;ic=1;var e=bl(),r=gl(),n=fr(),t=tr();function i(a,o){return o===n?t:o===t?0:o>0?e(o)?a:0:e(o)?r(t,a):t}return ba=i,ba}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Ra,ac;function dm(){if(ac)return Ra;ac=1;var e=Tr(),r=_r(),n=1072693247,t=1e300,i=1e-300;function a(o,s){var u,l;return l=r(o),u=l&e,u<=n?s<0?t*t:i*i:s>0?t*t:i*i}return Ra=a,Ra}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ya,oc;function hm(){if(oc)return ya;oc=1;var e=J(),r=tr();function n(t,i){return t===-1?(t-t)/(t-t):t===1?1:e(t)<1==(i===r)?0:r}return ya=n,ya}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ma,sc;function g8(){if(sc)return Ma;sc=1;var e=20;return Ma=e,Ma}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var La,uc;function mm(){if(uc)return La;uc=1;function e(r){return r===0?.5999999999999946:.5999999999999946+r*(.4285714285785502+r*(.33333332981837743+r*(.272728123808534+r*(.23066074577556175+r*.20697501780033842))))}return La=e,La}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Na,lc;function pm(){if(lc)return Na;lc=1;var e=_r(),r=zr(),n=de(),t=Hr(),i=g8(),a=mm(),o=1048575,s=1048576,u=1072693248,l=536870912,f=524288,v=9007199254740992,d=.9617966939259756,p=.9617967009544373,m=-7028461650952758e-24,h=[1,1.5],c=[0,.5849624872207642],_=[0,1350039202129749e-23];function q(R,w,b){var E,N,A,I,M,g,$,y,L,F,S,O,T,k,P,K,D,U,V,Q,C,H;return Q=0,b<s&&(w*=v,Q-=53,b=e(w)),Q+=(b>>i)-t|0,C=b&o|0,b=C|u|0,C<=235662?H=0:C<767610?H=1:(H=0,Q+=1,b-=s),w=n(w,b),y=h[H],U=w-y,V=1/(w+y),N=U*V,I=r(N,0),E=(b>>1|l)+f,E+=H<<18,g=n(0,E),$=w-(g-y),M=V*(U-I*g-I*$),A=N*N,D=A*A*a(A),D+=M*(I+N),A=I*I,g=3+A+D,g=r(g,0),$=D-(g-3-A),U=I*g,V=M*g+$*N,F=U+V,F=r(F,0),S=V-(F-U),O=p*F,T=m*F+S*d+_[H],L=c[H],K=Q,k=O+T+L+K,k=r(k,0),P=T-(k-K-L-O),R[0]=k,R[1]=P,R}return Na=q,Na}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ia,fc;function _m(){if(fc)return Ia;fc=1;function e(r){return r===0?.5:.5+r*(-.3333333333333333+r*.25)}return Ia=e,Ia}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Ea,vc;function gm(){if(vc)return Ea;vc=1;var e=zr(),r=_m(),n=1.4426950408889634,t=1.4426950216293335,i=19259629911266175e-24;function a(o,s){var u,l,f,v,d,p;return f=s-1,v=f*f*r(f),d=t*f,p=f*i-v*n,l=d+p,l=e(l,0),u=p-(l-d),o[0]=l,o[1]=u,o}return Ea=a,Ea}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Aa,cc;function $m(){if(cc)return Aa;cc=1;var e=.6931471805599453;return Aa=e,Aa}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Sa,dc;function wm(){if(dc)return Sa;dc=1;function e(r){return r===0?.16666666666666602:.16666666666666602+r*(-.0027777777777015593+r*(6613756321437934e-20+r*(-16533902205465252e-22+r*41381367970572385e-24)))}return Sa=e,Sa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Pa,hc;function qm(){if(hc)return Pa;hc=1;var e=_r(),r=de(),n=zr(),t=_8(),i=re(),a=$m(),o=Hr(),s=Tr(),u=f8(),l=g8(),f=wm(),v=1048576,d=1071644672,p=.6931471824645996,m=-1904654299957768e-24;function h(c,_,q){var R,w,b,E,N,A,I,M,g,$,y;return $=c&s|0,y=($>>l)-o|0,g=0,$>d&&(g=c+(v>>y+1)>>>0,y=((g&s)>>l)-o|0,R=(g&~(u>>y))>>>0,b=r(0,R),g=(g&u|v)>>l-y>>>0,c<0&&(g=-g),_-=b),b=q+_,b=n(b,0),N=b*p,A=(q-(b-_))*a+b*m,M=N+A,I=A-(M-N),b=M*M,w=M-b*f(b),E=M*w/(w-2)-(I+M*I),M=1-(E-M),c=e(M),c=t(c),c+=g<<l>>>0,c>>l<=0?M=i(M,g):M=r(M,c),M}return Pa=h,Pa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var Ta,mc;function bm(){if(mc)return Ta;mc=1;var e=X(),r=bl(),n=xr(),t=ne(),i=Z(),a=J(),o=_l(),s=zr(),u=_8(),l=fr(),f=tr(),v=Tr(),d=cm(),p=dm(),m=hm(),h=pm(),c=gm(),_=qm(),q=1072693247,R=1105199104,w=1139802112,b=1083179008,E=1072693248,N=1083231232,A=3230714880,I=31,M=1e300,g=1e-300,$=8008566259537294e-32,y=[0,0],L=[0,0];function F(S,O){var T,k,P,K,D,U,V,Q,C,H,B,or,er,W,j,sr;if(e(S)||e(O))return NaN;if(o.assign(O,y,1,0),U=y[0],V=y[1],V===0){if(O===0)return 1;if(O===1)return S;if(O===-1)return 1/S;if(O===.5)return i(S);if(O===-.5)return 1/i(S);if(O===2)return S*S;if(O===3)return S*S*S;if(O===4)return S*=S,S*S;if(n(O))return m(S,O)}if(o.assign(S,y,1,0),K=y[0],D=y[1],D===0){if(K===0)return d(S,O);if(S===1)return 1;if(S===-1&&r(O))return-1;if(n(S))return S===l?F(-0,-O):O<0?0:f}if(S<0&&t(O)===!1)return(S-S)/(S-S);if(P=a(S),T=K&v|0,k=U&v|0,Q=K>>>I|0,C=U>>>I|0,Q&&r(O)?Q=-1:Q=1,k>R){if(k>w)return p(S,O);if(T<q)return C===1?Q*M*M:Q*g*g;if(T>E)return C===0?Q*M*M:Q*g*g;er=c(L,P)}else er=h(L,P,T);if(H=s(O,0),or=(O-H)*er[0]+O*er[1],B=H*er[0],W=or+B,o.assign(W,y,1,0),j=u(y[0]),sr=u(y[1]),j>=b){if((j-b|sr)!==0||or+$>W-B)return Q*M*M}else if((j&v)>=N&&((j-A|sr)!==0||or<=W-B))return Q*g*g;return W=_(j,B,or),Q*W}return Ta=F,Ta}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ka,pc;function ar(){if(pc)return ka;pc=1;var e=bm();return ka=e,ka}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Fa,_c;function te(){if(_c)return Fa;_c=1;var e=2.718281828459045;return Fa=e,Fa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Oa,gc;function Lr(){if(gc)return Oa;gc=1;var e=2220446049250313e-31;return Oa=e,Oa}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Da,$c;function Rm(){if($c)return Da;$c=1;function e(r){var n,t,i;return r===0?1/0:(r<0?n=-r:n=r,n<=1?(t=709811.662581658+r*(679979.8474157227+r*(293136.7857211597+r*(74887.54032914672+r*(12555.290582413863+r*(1443.4299244417066+r*(115.24194596137347+r*(6.309239205732627+r*(.22668404630224365+r*(.004826466289237662+r*4624429436045379e-20))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=4624429436045379e-20+r*(.004826466289237662+r*(.22668404630224365+r*(6.309239205732627+r*(115.24194596137347+r*(1443.4299244417066+r*(12555.290582413863+r*(74887.54032914672+r*(293136.7857211597+r*(679979.8474157227+r*709811.662581658))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}return Da=e,Da}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Ca,wc;function ym(){if(wc)return Ca;wc=1;var e=X(),r=qr(),n=Z(),t=J(),i=ir(),a=ar(),o=te(),s=Lr(),u=Rm(),l=10.900511;function f(v,d){var p,m,h,c,_,q,R;return e(v)||e(d)?NaN:v<0||d<0?NaN:d===1?1/v:v===1?1/d:(R=v+d,R<s?(_=R/v,_/=d,_):R===v&&d<s?1/d:R===d&&v<s?1/v:(v<d&&(q=d,d=v,v=q),m=v+l-.5,h=d+l-.5,c=R+l-.5,_=u(v)*(u(d)/u(R)),p=v-.5-d,t(d*p)<c*100&&v>100?_*=i(p*r(-d/c)):_*=a(m/c,p),c>1e10?_*=a(m/c*(h/c),d):_*=a(m*h/(c*c),d),_*=n(o/h),_))}return Ca=f,Ca}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ba,qc;function He(){if(qc)return Ba;qc=1;var e=ym();return Ba=e,Ba}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ha,bc;function Mm(){if(bc)return Ha;bc=1;var e=tr();function r(n){return n===0&&1/n===e}return Ha=r,Ha}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ga,Rc;function Lm(){if(Rc)return Ga;Rc=1;var e=Mm();return Ga=e,Ga}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ua,yc;function Nm(){if(yc)return Ua;yc=1;var e=Lm(),r=X(),n=tr();function t(i,a){return r(i)||r(a)?NaN:i===n||a===n?n:i===a&&i===0?e(i)?i:a:i>a?i:a}return Ua=t,Ua}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Wa,Mc;function Ur(){if(Mc)return Wa;Mc=1;var e=Nm();return Wa=e,Wa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Xa,Lc;function Im(){if(Lc)return Xa;Lc=1;var e=fr();function r(n){return n===0&&1/n===e}return Xa=r,Xa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ka,Nc;function $8(){if(Nc)return Ka;Nc=1;var e=Im();return Ka=e,Ka}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Va,Ic;function Em(){if(Ic)return Va;Ic=1;var e=$8(),r=X(),n=fr();function t(i,a){return r(i)||r(a)?NaN:i===n||a===n?n:i===a&&i===0?e(i)?i:a:i<a?i:a}return Va=t,Va}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ya,Ec;function kr(){if(Ec)return Ya;Ec=1;var e=Em();return Ya=e,Ya}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ja,Ac;function Wr(){if(Ac)return ja;Ac=1;var e=17976931348623157e292;return ja=e,ja}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Qa,Sc;function w8(){if(Sc)return Qa;Sc=1;var e=2147483647;return Qa=e,Qa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ja,Pc;function Rl(){if(Pc)return Ja;Pc=1;var e=1.5707963267948966;return Ja=e,Ja}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Za,Tc;function Am(){if(Tc)return Za;Tc=1;function e(r){return r===0?.0416666666666666:.0416666666666666+r*(-.001388888888887411+r*2480158728947673e-20)}return Za=e,Za}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var za,kc;function Sm(){if(kc)return za;kc=1;function e(r){return r===0?-27557314351390663e-23:-27557314351390663e-23+r*(2087572321298175e-24+r*-11359647557788195e-27)}return za=e,za}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/k_cos.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var xa,Fc;function Pm(){if(Fc)return xa;Fc=1;var e=Am(),r=Sm();function n(t,i){var a,o,s,u;return u=t*t,s=u*u,o=u*e(u),o+=s*s*r(u),a=.5*u,s=1-a,s+(1-s-a+(u*o-t*i))}return xa=n,xa}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var r0,Oc;function q8(){if(Oc)return r0;Oc=1;var e=Pm();return r0=e,r0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/k_sin.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var e0,Dc;function Tm(){if(Dc)return e0;Dc=1;var e=-.16666666666666632,r=.00833333333332249,n=-.0001984126982985795,t=27557313707070068e-22,i=-25050760253406863e-24,a=158969099521155e-24;function o(s,u){var l,f,v,d;return d=s*s,v=d*d,l=r+d*(n+d*t)+d*v*(i+d*a),f=d*s,u===0?s+f*(e+d*l):s-(d*(.5*u-f*l)-u-f*e)}return e0=o,e0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var n0,Cc;function b8(){if(Cc)return n0;Cc=1;var e=Tm();return n0=e,n0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_sin.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var t0,Bc;function km(){if(Bc)return t0;Bc=1;var e=Tr(),r=ce(),n=_r(),t=q8(),i=b8(),a=$l(),o=1072243195,s=1045430272,u=[0,0];function l(f){var v,d;if(v=n(f),v&=e,v<=o)return v<s?f:i(f,0);if(v>=r)return NaN;switch(d=a(f,u),d&3){case 0:return i(u[0],u[1]);case 1:return t(u[0],u[1]);case 2:return-i(u[0],u[1]);default:return-t(u[0],u[1])}}return t0=l,t0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var i0,Hc;function he(){if(Hc)return i0;Hc=1;var e=km();return i0=e,i0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var a0,Gc;function Ge(){if(Gc)return a0;Gc=1;var e=2.5066282746310007;return a0=e,a0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var o0,Uc;function Fm(){if(Uc)return o0;Uc=1;function e(r){return r===0?.08333333333334822:.08333333333334822+r*(.0034722222160545866+r*(-.0026813261780578124+r*(-.00022954996161337813+r*.0007873113957930937)))}return o0=e,o0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C code, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier
*
* Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
*
* Stephen L. Moshier
* moshier@na-net.ornl.gov
* ```
*/var s0,Wc;function Om(){if(Wc)return s0;Wc=1;var e=Ge(),r=ar(),n=ir(),t=Fm(),i=143.01608;function a(o){var s,u,l;return s=1/o,s=1+s*t(s),u=n(o),o>i?(l=r(o,.5*o-.25),u=l*(l/u)):u=r(o,o-.5)/u,e*u*s}return s0=a,s0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var u0,Xc;function Dm(){if(Xc)return u0;Xc=1;var e=.5772156649015329;return u0=e,u0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C code, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier
*
* Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
*
* Stephen L. Moshier
* moshier@na-net.ornl.gov
* ```
*/var l0,Kc;function Cm(){if(Kc)return l0;Kc=1;var e=Dm();function r(n,t){return t/((1+e*n)*n)}return l0=r,l0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var f0,Vc;function Bm(){if(Vc)return f0;Vc=1;function e(r){var n,t,i;return r===0?1:(r<0?n=-r:n=r,n<=1?(t=1+r*(.4942148268014971+r*(.20744822764843598+r*(.04763678004571372+r*(.010421379756176158+r*(.0011913514700658638+r*(.00016011952247675185+r*0)))))),i=1+r*(.0714304917030273+r*(-.23459179571824335+r*(.035823639860549865+r*(.011813978522206043+r*(-.004456419138517973+r*(.0005396055804933034+r*-23158187332412014e-21))))))):(r=1/r,t=0+r*(.00016011952247675185+r*(.0011913514700658638+r*(.010421379756176158+r*(.04763678004571372+r*(.20744822764843598+r*(.4942148268014971+r*1)))))),i=-23158187332412014e-21+r*(.0005396055804933034+r*(-.004456419138517973+r*(.011813978522206043+r*(.035823639860549865+r*(-.23459179571824335+r*(.0714304917030273+r*1))))))),t/i)}return f0=e,f0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C code, long comment, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier
*
* Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
*
* Stephen L. Moshier
* moshier@na-net.ornl.gov
* ```
*/var v0,Yc;function Hm(){if(Yc)return v0;Yc=1;var e=X(),r=ne(),n=$8(),t=J(),i=yr(),a=he(),o=tr(),s=fr(),u=Ar(),l=Om(),f=Cm(),v=Bm();function d(p){var m,h,c,_;if(r(p)&&p<0||p===s||e(p))return NaN;if(p===0)return n(p)?s:o;if(p>171.61447887182297)return o;if(p<-170.5674972726612)return 0;if(h=t(p),h>33)return p>=0?l(p):(c=i(h),(c&1)===0?m=-1:m=1,_=h-c,_>.5&&(c+=1,_=h-c),_=h*a(u*_),m*u/(t(_)*l(h)));for(_=1;p>=3;)p-=1,_*=p;for(;p<0;){if(p>-1e-9)return f(p,_);_/=p,p+=1}for(;p<2;){if(p<1e-9)return f(p,_);_/=p,p+=1}return p===2?_:(p-=2,_*v(p))}return v0=d,v0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var c0,jc;function Nr(){if(jc)return c0;jc=1;var e=Hm();return c0=e,c0}/**
* @license Apache-2.0
*
* Copyright (c) 2025 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var d0,Qc;function Ue(){if(Qc)return d0;Qc=1;var e=170;return d0=e,d0}var Gm=[1,1,2,6,24,120,720,5040,40320,362880,3628800,39916800,479001600,6227020800,87178291200,1307674368e3,20922789888e3,355687428096e3,6402373705728e3,121645100408832e3,243290200817664e4,5109094217170944e4,11240007277776077e5,2585201673888498e7,6204484017332394e8,15511210043330986e9,40329146112660565e10,10888869450418352e12,30488834461171387e13,8841761993739702e15,26525285981219107e16,8222838654177922e18,2631308369336935e20,8683317618811886e21,29523279903960416e22,10333147966386145e24,37199332678990125e25,13763753091226346e27,5230226174666011e29,20397882081197444e30,8159152832478977e32,3345252661316381e34,140500611775288e37,6041526306337383e37,2658271574788449e39,11962222086548019e40,5502622159812089e42,25862324151116818e43,12413915592536073e45,6082818640342675e47,30414093201713376e48,15511187532873822e50,8065817517094388e52,42748832840600255e53,2308436973392414e56,12696403353658276e57,7109985878048635e59,40526919504877214e60,23505613312828785e62,13868311854568984e64,832098711274139e67,5075802138772248e68,3146997326038794e70,198260831540444e73,12688693218588417e73,8247650592082472e75,5443449390774431e77,3647111091818868e79,24800355424368305e80,1711224524281413e83,11978571669969892e84,8504785885678623e86,61234458376886085e87,44701154615126844e89,3307885441519386e92,248091408113954e95,18854947016660504e95,14518309202828587e97,11324281178206297e99,8946182130782976e101,7156945704626381e103,5797126020747368e105,4753643337012842e107,3945523969720659e109,3314240134565353e111,281710411438055e114,24227095383672734e114,2107757298379528e117,18548264225739844e118,1650795516090846e121,14857159644817615e122,1352001527678403e125,12438414054641308e126,11567725070816416e128,1087366156656743e131,1032997848823906e133,9916779348709496e134,9619275968248212e136,9426890448883248e138,9332621544394415e140,9332621544394415e142,942594775983836e145,9614466715035127e146,990290071648618e149,10299016745145628e150,1081396758240291e153,11462805637347084e154,1226520203196138e157,1324641819451829e159,14438595832024937e160,1588245541522743e163,17629525510902446e164,1974506857221074e167,22311927486598138e168,25435597334721877e170,2925093693493016e173,3393108684451898e175,3969937160808721e177,4684525849754291e179,5574585761207606e181,6689502913449127e183,8094298525273444e185,9875044200833601e187,1214630436702533e190,1506141741511141e192,1882677176888926e194,2372173242880047e196,30126600184576594e197,3856204823625804e200,4974504222477287e202,6466855489220474e204,847158069087882e207,11182486511960043e208,14872707060906857e210,19929427461615188e212,26904727073180504e214,3659042881952549e217,5012888748274992e219,6917786472619489e221,9615723196941089e223,13462012475717526e225,1898143759076171e228,2695364137888163e230,3854370717180073e232,55502938327393044e233,8047926057471992e236,11749972043909107e238,1727245890454639e241,25563239178728654e242,380892263763057e246,5713383956445855e247,862720977423324e250,13113358856834524e251,20063439050956823e253,30897696138473508e255,4789142901463394e258,7471062926282894e260,11729568794264145e262,1853271869493735e265,29467022724950384e266,47147236359920616e268,7590705053947219e271,12296942187394494e273,20044015765453026e275,3287218585534296e278,5423910666131589e280,9003691705778438e282,1503616514864999e285,25260757449731984e286,4269068009004705e289,7257415615307999e291];/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var h0,Jc;function Um(){if(Jc)return h0;Jc=1;var e=X(),r=ne(),n=Nr(),t=tr(),i=Ue(),a=Gm;function o(s){return e(s)?NaN:r(s)?s<0?NaN:s<=i?a[s]:t:n(s+1)}return h0=o,h0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var m0,Zc;function R8(){if(Zc)return m0;Zc=1;var e=Um();return m0=e,m0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var p0,zc;function Wm(){if(zc)return p0;zc=1;function e(r){var n,t,i;return r===0?1/0:(r<0?n=-r:n=r,n<=1?(t=3847467039331777e-5+r*(3685766504351951e-5+r*(1588920245372942e-5+r*(4059208354298835e-6+r*(6805476611834733e-7+r*(7823975500312005e-8+r*(6246580776401795e-9+r*(341986.3488721347+r*(12287.194511824551+r*(261.61404416416684+r*2.5066282746310007))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=2.5066282746310007+r*(261.61404416416684+r*(12287.194511824551+r*(341986.3488721347+r*(6246580776401795e-9+r*(7823975500312005e-8+r*(6805476611834733e-7+r*(4059208354298835e-6+r*(1588920245372942e-5+r*(3685766504351951e-5+r*3847467039331777e-5))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}return p0=e,p0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/lanczos.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var _0,xc;function Xm(){if(xc)return _0;xc=1;var e=Wm();return _0=e,_0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var g0,r3;function Km(){if(r3)return g0;r3=1;var e=Xm();return g0=e,g0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $0,e3;function me(){if(e3)return $0;e3=1;var e=10.900511;return $0=e,$0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006-7, 2013-14.
* Copyright Paul A. Bristow 2007, 2013-14.
* Copyright Nikhar Agrawal 2013-14.
* Copyright Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var w0,n3;function Vm(){if(n3)return w0;n3=1;var e=Km(),r=Nr(),n=qr(),t=J(),i=ir(),a=ar(),o=Lr(),s=te(),u=me(),l=Ue(),f=4269068009004705e289;function v(d,p){var m,h,c;return d<o?p>=l?(h=v(p,l-p),h*=d,h*=f,1/h):1/(d*r(d+p)):(c=d+u-.5,d+p===d?t(p/c)<o?m=i(-p):m=1:(t(p)<10?m=i((.5-d)*n(p/c)):m=a(c/(c+p),d-.5),m*=e(d)/e(d+p)),m*=a(s/(c+p),p),m)}return w0=v,w0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006-7, 2013-14.
* Copyright Paul A. Bristow 2007, 2013-14.
* Copyright Nikhar Agrawal 2013-14.
* Copyright Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var q0,t3;function Ym(){if(t3)return q0;t3=1;var e=J(),r=yr(),n=Nr(),t=R8(),i=Ue(),a=Vm();function o(s,u){var l,f,v;if(s<=0||s+u<=0)return n(s)/n(s+u);if(f=r(u),f===u){if(v=r(s),v===s&&s<=i&&s+u<=i)return t(v-1)/t(f+v-1);if(e(u)<20){if(u===0)return 1;if(u<0){for(s-=1,l=s,u+=1;u!==0;)s-=1,l*=s,u+=1;return l}for(l=1/s,u-=1;u!==0;)s+=1,l/=s,u-=1;return l}}return a(s,u)}return q0=o,q0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var b0,i3;function yl(){if(i3)return b0;i3=1;var e=Ym();return b0=e,b0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_cos.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var R0,a3;function jm(){if(a3)return R0;a3=1;var e=_r(),r=q8(),n=b8(),t=$l(),i=Tr(),a=ce(),o=[0,0],s=1072243195,u=1044381696;function l(f){var v,d;if(v=e(f),v&=i,v<=s)return v<u?1:r(f,0);if(v>=a)return NaN;switch(d=t(f,o),d&3){case 0:return r(o[0],o[1]);case 1:return-n(o[0],o[1]);case 2:return-r(o[0],o[1]);default:return n(o[0],o[1])}}return R0=l,R0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var y0,o3;function Ml(){if(o3)return y0;o3=1;var e=jm();return y0=e,y0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var M0,s3;function Qm(){if(s3)return M0;s3=1;var e=X(),r=xr(),n=Ml(),t=he(),i=J(),a=gl(),o=Ar();function s(u){var l,f;return e(u)?NaN:r(u)?NaN:(f=u%2,l=i(f),l===0||l===1?a(0,f):l<.25?t(o*f):l<.75?(l=.5-l,a(n(o*l),f)):l<1.25?(f=a(1,f)-f,t(o*f)):l<1.75?(l-=1.5,-a(n(o*l),f)):(f-=a(2,f),t(o*f)))}return M0=s,M0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var L0,u3;function Jm(){if(u3)return L0;u3=1;var e=Qm();return L0=e,L0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var N0,l3;function Zm(){if(l3)return N0;l3=1;function e(r){return r===0?.06735230105312927:.06735230105312927+r*(.007385550860814029+r*(.0011927076318336207+r*(.00022086279071390839+r*25214456545125733e-21)))}return N0=e,N0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var I0,f3;function zm(){if(f3)return I0;f3=1;function e(r){return r===0?.020580808432516733:.020580808432516733+r*(.0028905138367341563+r*(.0005100697921535113+r*(.00010801156724758394+r*44864094961891516e-21)))}return I0=e,I0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var E0,v3;function xm(){if(v3)return E0;v3=1;function e(r){return r===0?1.3920053346762105:1.3920053346762105+r*(.7219355475671381+r*(.17193386563280308+r*(.01864591917156529+r*(.0007779424963818936+r*7326684307446256e-21))))}return E0=e,E0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var A0,c3;function rp(){if(c3)return A0;c3=1;function e(r){return r===0?.21498241596060885:.21498241596060885+r*(.325778796408931+r*(.14635047265246445+r*(.02664227030336386+r*(.0018402845140733772+r*3194753265841009e-20))))}return A0=e,A0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var S0,d3;function ep(){if(d3)return S0;d3=1;function e(r){return r===0?-.032788541075985965:-.032788541075985965+r*(.006100538702462913+r*(-.0014034646998923284+r*.00031563207090362595))}return S0=e,S0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var P0,h3;function np(){if(h3)return P0;h3=1;function e(r){return r===0?.01797067508118204:.01797067508118204+r*(-.0036845201678113826+r*(.000881081882437654+r*-.00031275416837512086))}return P0=e,P0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var T0,m3;function tp(){if(m3)return T0;m3=1;function e(r){return r===0?-.010314224129834144:-.010314224129834144+r*(.0022596478090061247+r*(-.0005385953053567405+r*.0003355291926355191))}return T0=e,T0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var k0,p3;function ip(){if(p3)return k0;p3=1;function e(r){return r===0?.6328270640250934:.6328270640250934+r*(1.4549225013723477+r*(.9777175279633727+r*(.22896372806469245+r*.013381091853678766)))}return k0=e,k0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var F0,_3;function ap(){if(_3)return F0;_3=1;function e(r){return r===0?2.4559779371304113:2.4559779371304113+r*(2.128489763798934+r*(.7692851504566728+r*(.10422264559336913+r*.003217092422824239)))}return F0=e,F0}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var O0,g3;function op(){if(g3)return O0;g3=1;function e(r){return r===0?.08333333333333297:.08333333333333297+r*(-.0027777777772877554+r*(.0007936505586430196+r*(-.00059518755745034+r*(.0008363399189962821+r*-.0016309293409657527))))}return O0=e,O0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/e_lgamma_r.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var D0,$3;function sp(){if($3)return D0;$3=1;var e=X(),r=xr(),n=J(),t=rr(),i=ql(),a=Jm(),o=Ar(),s=tr(),u=Zm(),l=zm(),f=xm(),v=rp(),d=ep(),p=np(),m=tp(),h=ip(),c=ap(),_=op(),q=.07721566490153287,R=.3224670334241136,w=1,b=-.07721566490153287,E=.48383612272381005,N=-.1475877229945939,A=.06462494023913339,I=-.07721566490153287,M=1,g=.4189385332046727,$=1.4616321449683622,y=4503599627370496,L=72057594037927940,F=13877787807814457e-33,S=1.4616321449683622,O=-.12148629053584961,T=-3638676997039505e-33;function k(P){var K,D,U,V,Q,C,H,B,or,er,W,j,sr;if(e(P)||r(P))return P;if(P===0)return s;if(P<0?(K=!0,P=-P):K=!1,P<F)return-t(P);if(K){if(P>=y||(or=a(P),or===0))return s;D=t(o/n(or*P))}if(P===1||P===2)return 0;if(P<2)switch(P<=.9?(sr=-t(P),P>=$-1+.27?(W=1-P,U=0):P>=$-1-.27?(W=P-(S-1),U=1):(W=P,U=2)):(sr=0,P>=$+.27?(W=2-P,U=0):P>=$-.27?(W=P-S,U=1):(W=P-1,U=2)),U){case 0:j=W*W,C=q+j*u(j),Q=j*(R+j*l(j)),H=W*C+Q,sr+=H-.5*W;break;case 1:j=W*W,er=j*W,C=E+er*d(er),Q=N+er*p(er),V=A+er*m(er),H=j*C-(T-er*(Q+W*V)),sr+=O+H;break;case 2:C=W*(I+W*h(W)),Q=M+W*c(W),sr+=-.5*W+C/Q;break}else if(P<8)switch(U=i(P),W=P-U,H=W*(b+W*v(W)),B=w+W*f(W),sr=.5*W+H/B,j=1,U){case 7:j*=W+6;case 6:j*=W+5;case 5:j*=W+4;case 4:j*=W+3;case 3:j*=W+2,sr+=t(j)}else P<L?(or=t(P),j=1/P,W=j*j,er=g+j*_(W),sr=(P-.5)*(or-1)+er):sr=P*(t(P)-1);return K&&(sr=D-sr),sr}return D0=k,D0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var C0,w3;function ie(){if(w3)return C0;w3=1;var e=sp();return C0=e,C0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var B0,q3;function Fr(){if(q3)return B0;q3=1;var e=709.782712893384;return B0=e,B0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var H0,b3;function up(){if(b3)return H0;b3=1;var e=14901161193847656e-24;return H0=e,H0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var G0,R3;function lp(){if(R3)return G0;R3=1;var e=eval;return G0=e,G0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var U0,y3;function fp(){if(y3)return U0;y3=1;var e=lp();function r(){var n;try{e('"use strict"; (function* () {})'),n=!0}catch{n=!1}return n}return U0=r,U0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var W0,M3;function y8(){if(M3)return W0;M3=1;var e=fp();return W0=e,W0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var X0,L3;function vp(){if(L3)return X0;L3=1;var e=J(),r=Lr(),n=1e6;function t(i,a){var o,s,u,l,f,v;if(v={},arguments.length>1&&(v=a),s=v.tolerance||r,l=v.maxTerms||n,f=v.initialValue||0,o=typeof i.next=="function",o===!0){for(u of i)if(f+=u,e(s*f)>=e(u)||--l===0)break}else do u=i(),f+=u;while(e(s*f)<e(u)&&--l);return f}return X0=t,X0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var K0,N3;function cp(){if(N3)return K0;N3=1;var e=J(),r=Lr(),n=1e6;function t(i,a){var o,s,u,l,f;f={},arguments.length>1&&(f=a),o=f.tolerance||r,u=f.maxTerms||n,l=f.initialValue||0;do s=i(),l+=s;while(e(o*l)<e(s)&&--u);return l}return K0=t,K0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var V0,I3;function pe(){if(I3)return V0;I3=1;var e=y8(),r=vp(),n=cp(),t;return e()?t=r:t=n,V0=t,V0}/**
* @license Apache-2.0
*
* Copyright (c) 2025 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Y0,E3;function dp(){if(E3)return Y0;E3=1;function e(r,n){var t=1,i=r,a=n;return o;function o(){var s=t;return t*=i/a,i-=1,s}}return Y0=e,Y0}/**
* @license Apache-2.0
*
* Copyright (c) 2025 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var j0,A3;function hp(){if(A3)return j0;A3=1;var e=pe(),r=dp();function n(t,i){var a,o;return o=r(t,i),a=e(o),a}return j0=n,j0}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Q0,S3;function mp(){if(S3)return Q0;S3=1;var e=ir();function r(n,t){var i,a,o,s;if(o=e(-t),a=o,a!==0)for(i=a,s=1;s<n;++s)i/=s,i*=t,a+=i;return a}return Q0=r,Q0}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var J0,P3;function pp(){if(P3)return J0;P3=1;function e(r){return r===0?-.3250421072470015:-.3250421072470015+r*(-.02848174957559851+r*(-.005770270296489442+r*-23763016656650163e-21))}return J0=e,J0}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Z0,T3;function _p(){if(T3)return Z0;T3=1;function e(r){return r===0?.39791722395915535:.39791722395915535+r*(.0650222499887673+r*(.005081306281875766+r*(.00013249473800432164+r*-3960228278775368e-21)))}return Z0=e,Z0}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var z0,k3;function gp(){if(k3)return z0;k3=1;function e(r){return r===0?.41485611868374833:.41485611868374833+r*(-.3722078760357013+r*(.31834661990116175+r*(-.11089469428239668+r*(.035478304325618236+r*-.002166375594868791))))}return z0=e,z0}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var x0,F3;function $p(){if(F3)return x0;F3=1;function e(r){return r===0?.10642088040084423:.10642088040084423+r*(.540397917702171+r*(.07182865441419627+r*(.12617121980876164+r*(.01363708391202905+r*.011984499846799107))))}return x0=e,x0}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ro,O3;function wp(){if(O3)return ro;O3=1;function e(r){return r===0?-.6938585727071818:-.6938585727071818+r*(-10.558626225323291+r*(-62.375332450326006+r*(-162.39666946257347+r*(-184.60509290671104+r*(-81.2874355063066+r*-9.814329344169145)))))}return ro=e,ro}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var eo,D3;function qp(){if(D3)return eo;D3=1;function e(r){return r===0?19.651271667439257:19.651271667439257+r*(137.65775414351904+r*(434.56587747522923+r*(645.3872717332679+r*(429.00814002756783+r*(108.63500554177944+r*(6.570249770319282+r*-.0604244152148581))))))}return eo=e,eo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var no,C3;function bp(){if(C3)return no;C3=1;function e(r){return r===0?-.799283237680523:-.799283237680523+r*(-17.757954917754752+r*(-160.63638485582192+r*(-637.5664433683896+r*(-1025.0951316110772+r*-483.5191916086514))))}return no=e,no}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var to,B3;function Rp(){if(B3)return to;B3=1;function e(r){return r===0?30.33806074348246:30.33806074348246+r*(325.7925129965739+r*(1536.729586084437+r*(3199.8582195085955+r*(2553.0504064331644+r*(474.52854120695537+r*-22.44095244658582)))))}return to=e,to}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_erf.c}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
*
* Developed at SunPro, a Sun Microsystems, Inc. business.
* Permission to use, copy, modify, and distribute this
* software is freely granted, provided that this notice
* is preserved.
* ```
*/var io,H3;function yp(){if(H3)return io;H3=1;var e=X(),r=ir(),n=zr(),t=tr(),i=fr(),a=pp(),o=_p(),s=gp(),u=$p(),l=wp(),f=qp(),v=bp(),d=Rp(),p=1e-300,m=13877787807814457e-33,h=.8450629115104675,c=.12837916709551256,_=1,q=-.0023621185607526594,R=1,w=-.009864944034847148,b=1,E=-.0098649429247001,N=1;function A(I){var M,g,$,y,L,F,S,O;if(e(I))return NaN;if(I===t)return 0;if(I===i)return 2;if(I===0)return 1;if(I<0?(M=!0,g=-I):(M=!1,g=I),g<.84375)return g<m?1-I:($=I*I,y=c+$*a($),L=_+$*o($),F=y/L,I<.25?1-(I+I*F):(y=I*F,y+=I-.5,.5-y));if(g<1.25)return L=g-1,S=q+L*s(L),O=R+L*u(L),M?1+h+S/O:1-h-S/O;if(g<28){if(L=1/(g*g),g<2.857142857142857)y=w+L*l(L),L=b+L*f(L);else{if(I<-6)return 2-p;y=E+L*v(L),L=N+L*d(L)}return $=n(g,0),y=r(-($*$)-.5625)*r(($-g)*($+g)+y/L),M?2-y/g:y/g}return M?2-p:p*p}return io=A,io}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ao,G3;function We(){if(G3)return ao;G3=1;var e=yp();return ao=e,ao}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var oo,U3;function Mp(){if(U3)return oo;U3=1;var e=We(),r=Z(),n=ir(),t=Ar();function i(a,o){var s,u,l,f,v;if(f=e(r(o)),f!==0&&a>1){for(u=n(-o)/r(t*o),u*=o,s=.5,u/=s,l=u,v=2;v<a;++v)u/=v-s,u*=o,l+=u;f+=l}return f}return oo=i,oo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var so,W3;function ae(){if(W3)return so;W3=1;var e=-708.3964185322641;return so=e,so}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var uo,X3;function Lp(){if(X3)return uo;X3=1;var e=ir(),r=ar(),n=rr(),t=Fr(),i=ae();function a(o,s){var u,l;return l=o*n(s),s>=1?l<t&&-s>i?u=r(s,o)*e(-s):o>=1?u=r(s/e(s/o),o):u=e(l-s):l>i?u=r(s,o)*e(-s):s/o<t?u=r(s/e(s/o),o):u=e(l-s),u}return uo=a,uo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var lo,K3;function M8(){if(K3)return lo;K3=1;function e(r,n){var t,i;if(i=r.length,i<2||n===0)return i===0?0:r[0];for(i-=1,t=r[i]*n+r[i-1],i-=2;i>=0;)t=t*n+r[i],i-=1;return t}return lo=e,lo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var fo,V3;function Np(){if(V3)return fo;V3=1;var e=Function;return fo=e,fo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var vo,Y3;function Ip(){if(Y3)return vo;Y3=1;var e=Np();return vo=e,vo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var co,j3;function Ep(){if(j3)return co;j3=1;var e=Ip(),r=M8();function n(t){var i,a,o,s;if(t.length>500)return u;if(i="return function evalpoly(x){",a=t.length,a===0)i+="return 0.0;";else if(a===1)i+="return "+t[0]+";";else{for(i+="if(x===0.0){return "+t[0]+";}",i+="return "+t[0],o=a-1,s=1;s<a;s++)i+="+x*",s<o&&(i+="("),i+=t[s];for(s=0;s<o-1;s++)i+=")";i+=";"}return i+="}",i+="//# sourceURL=evalpoly.factory.js",new e(i)();function u(l){return r(t,l)}}return co=n,co}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ho,Q3;function Or(){if(Q3)return ho;Q3=1;var e=vr(),r=M8(),n=Ep();return e(r,"factory",n),ho=r,ho}/**
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_83_0/boost/math/special_functions/log1p.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2005-2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
*/var mo,J3;function Ap(){if(J3)return mo;J3=1;function e(r){var n=-r,t=-1,i=0;return a;function a(){return t*=n,i+=1,t/i}}return mo=e,mo}/**
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_83_0/boost/math/special_functions/log1p.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2005-2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var po,Z3;function Sp(){if(Z3)return po;Z3=1;var e=J(),r=rr(),n=Lr(),t=pe(),i=Ap();function a(o){var s,u;return o<=-1?NaN:(u=e(o),u>.95?r(1+o)-o:u<n?-o*o/2:(s={initialValue:-o},t(i(o),s)))}return po=a,po}/**
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _o,z3;function L8(){if(z3)return _o;z3=1;var e=Sp();return _o=e,_o}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var go,x3;function Xe(){if(x3)return go;x3=1;var e=6.283185307179586;return go=e,go}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $o,r6;function Pp(){if(r6)return $o;r6=1;function e(r){return r===0?-.3333333333333333:-.3333333333333333+r*(.08333333333333333+r*(-.014814814814814815+r*(.0011574074074074073+r*(.0003527336860670194+r*(-.0001787551440329218+r*(3919263178522438e-20+r*(-21854485106799924e-22+r*(-185406221071516e-20+r*(8296711340953087e-22+r*(-17665952736826078e-23+r*(6707853543401498e-24+r*(10261809784240309e-24+r*(-4382036018453353e-24+r*914769958223679e-24)))))))))))))}return $o=e,$o}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var wo,e6;function Tp(){if(e6)return wo;e6=1;function e(r){return r===0?-.001851851851851852:-.001851851851851852+r*(-.003472222222222222+r*(.0026455026455026454+r*(-.0009902263374485596+r*(.00020576131687242798+r*(-4018775720164609e-22+r*(-18098550334489977e-21+r*(764916091608111e-20+r*(-16120900894563446e-22+r*(4647127802807434e-24+r*(1378633446915721e-22+r*(-5752545603517705e-23+r*11951628599778148e-24)))))))))))}return wo=e,wo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qo,n6;function kp(){if(n6)return qo;n6=1;function e(r){return r===0?.004133597883597883:.004133597883597883+r*(-.0026813271604938273+r*(.0007716049382716049+r*(20093878600823047e-22+r*(-.00010736653226365161+r*(52923448829120125e-21+r*(-12760635188618728e-21+r*(3423578734096138e-23+r*(13721957309062932e-22+r*(-6298992138380055e-22+r*14280614206064242e-23)))))))))}return qo=e,qo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var bo,t6;function Fp(){if(t6)return bo;t6=1;function e(r){return r===0?.0006494341563786008:.0006494341563786008+r*(.00022947209362139917+r*(-.0004691894943952557+r*(.00026772063206283885+r*(-7561801671883977e-20+r*(-2396505113867297e-22+r*(11082654115347302e-21+r*(-56749528269915965e-22+r*14230900732435883e-22)))))))}return bo=e,bo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ro,i6;function Op(){if(i6)return Ro;i6=1;function e(r){return r===0?-.0008618882909167117:-.0008618882909167117+r*(.0007840392217200666+r*(-.0002990724803031902+r*(-14638452578843418e-22+r*(6641498215465122e-20+r*(-3968365047179435e-20+r*11375726970678419e-21)))))}return Ro=e,Ro}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var yo,a6;function Dp(){if(a6)return yo;a6=1;function e(r){return r===0?-.00033679855336635813:-.00033679855336635813+r*(-6972813758365858e-20+r*(.0002772753244959392+r*(-.00019932570516188847+r*(6797780477937208e-20+r*(1419062920643967e-22+r*(-13594048189768693e-21+r*(8018470256334202e-21+r*-2291481176508095e-21)))))))}return yo=e,yo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Mo,o6;function Cp(){if(o6)return Mo;o6=1;function e(r){return r===0?.0005313079364639922:.0005313079364639922+r*(-.0005921664373536939+r*(.0002708782096718045+r*(7902353232660328e-22+r*(-8153969367561969e-20+r*(561168275310625e-19+r*-18329116582843375e-21)))))}return Mo=e,Mo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Lo,s6;function Bp(){if(s6)return Lo;s6=1;function e(r){return r===0?.00034436760689237765:.00034436760689237765+r*(5171790908260592e-20+r*(-.00033493161081142234+r*(.0002812695154763237+r*-.00010976582244684731)))}return Lo=e,Lo}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var No,u6;function Hp(){if(u6)return No;u6=1;function e(r){return r===0?-.0006526239185953094:-.0006526239185953094+r*(.0008394987206720873+r*-.000438297098541721)}return No=e,No}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Io,l6;function Gp(){if(l6)return Io;l6=1;var e=Or(),r=L8(),n=We(),t=Z(),i=ir(),a=Xe(),o=Pp(),s=Tp(),u=kp(),l=Fp(),f=Op(),v=Dp(),d=Cp(),p=Bp(),m=Hp(),h=[0,0,0,0,0,0,0,0,0,0];function c(_,q){var R,w,b,E,N;return w=(q-_)/_,b=-r(w),E=_*b,N=t(2*b),q<_&&(N=-N),h[0]=o(N),h[1]=s(N),h[2]=u(N),h[3]=l(N),h[4]=f(N),h[5]=v(N),h[6]=d(N),h[7]=p(N),h[8]=m(N),h[9]=-.0005967612901927463,R=e(h,1/_),R*=i(-E)/t(a*_),q<_&&(R=-R),R+=n(t(E))/2,R}return Io=c,Io}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Eo,f6;function Up(){if(f6)return Eo;f6=1;function e(r,n){var t=1,i=r,a=n;return o;function o(){var s=t;return i+=1,t*=a/i,s}}return Eo=e,Eo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Ao,v6;function N8(){if(v6)return Ao;v6=1;var e=pe(),r=Up();function n(t,i,a){var o,s;return a=a||0,s=r(t,i),o=e(s,{initialValue:a}),o}return Ao=n,Ao}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var So,c6;function Wp(){if(c6)return So;c6=1;function e(r){var n,t,i;return r===0?1/0:(r<0?n=-r:n=r,n<=1?(t=709811.662581658+r*(679979.8474157227+r*(293136.7857211597+r*(74887.54032914672+r*(12555.290582413863+r*(1443.4299244417066+r*(115.24194596137347+r*(6.309239205732627+r*(.22668404630224365+r*(.004826466289237662+r*4624429436045379e-20))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=4624429436045379e-20+r*(.004826466289237662+r*(.22668404630224365+r*(6.309239205732627+r*(115.24194596137347+r*(1443.4299244417066+r*(12555.290582413863+r*(74887.54032914672+r*(293136.7857211597+r*(679979.8474157227+r*709811.662581658))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}return So=e,So}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/lanczos.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Po,d6;function Xp(){if(d6)return Po;d6=1;var e=Wp();return Po=e,Po}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var To,h6;function Ke(){if(h6)return To;h6=1;var e=Xp();return To=e,To}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006-7, 2013-14.
* Copyright Paul A. Bristow 2007, 2013-14.
* Copyright Nikhar Agrawal 2013-14.
* Copyright Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var ko,m6;function Kp(){if(m6)return ko;m6=1;var e=Ke(),r=ie(),n=Nr(),t=L8(),i=Z(),a=J(),o=ir(),s=ar(),u=Ur(),l=kr(),f=rr(),v=Wr(),d=Fr(),p=ae(),m=me(),h=te();function c(_,q){var R,w,b,E,N,A,I;return b=_+m-.5,I=(q-_-m+.5)/b,_<1?q<=p||_<1/v?o(_*f(q)-q-r(_)):s(q,_)*o(-q)/n(_):(a(I*I*_)<=100&&_>150?(R=_*t(I)+q*(.5-m)/b,R=o(R)):(E=_*f(q/b),N=_-q,l(E,N)<=p||u(E,N)>=d?(w=N/_,l(E,N)/2>p&&u(E,N)/2<d?(A=s(q/b,_/2)*o(N/2),R=A*A):l(E,N)/4>p&&u(E,N)/4<d&&q>_?(A=s(q/b,_/4)*o(N/4),R=A*A,R*=R):w>p&&w<d?R=s(q*o(w)/b,_):R=o(E+N)):R=s(q/b,_)*o(N)),R*=i(b/h)/e(_),R)}return ko=c,ko}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/powm1.hpp}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Fo,p6;function Vp(){if(p6)return Fo;p6=1;var e=X(),r=xr(),n=J(),t=ee(),i=rr(),a=ar(),o=ql();function s(u,l){var f,v;if(e(u)||e(l))return NaN;if(l===0)return 0;if(u===0)return-1;if(u<0&&l%2===0&&(u=-u),u>0){if((n(l*(u-1))<.5||n(l)<.2)&&(v=i(u)*l,v<.5))return t(v)}else if(o(l)!==l)return NaN;return f=a(u,l)-1,r(f)||e(f)?NaN:f}return Fo=s,Fo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Oo,_6;function Yp(){if(_6)return Oo;_6=1;var e=Vp();return Oo=e,Oo}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Do,g6;function jp(){if(g6)return Do;g6=1;function e(r){var n,t,i;return r===0?-.01803556856784494:(r<0?n=-r:n=r,n<=1?(t=-.01803556856784494+r*(.02512664961998968+r*(.049410315156753225+r*(.0172491608709614+r*(-.0002594535632054381+r*(-.0005410098692152044+r*(-3245886498259485e-20+r*0)))))),i=1+r*(1.962029871977952+r*(1.4801966942423133+r*(.5413914320717209+r*(.09885042511280101+r*(.008213096746488934+r*(.00022493629192211576+r*-22335276320861708e-23))))))):(r=1/r,t=0+r*(-3245886498259485e-20+r*(-.0005410098692152044+r*(-.0002594535632054381+r*(.0172491608709614+r*(.049410315156753225+r*(.02512664961998968+r*-.01803556856784494)))))),i=-22335276320861708e-23+r*(.00022493629192211576+r*(.008213096746488934+r*(.09885042511280101+r*(.5413914320717209+r*(1.4801966942423133+r*(1.962029871977952+r*1))))))),t/i)}return Do=e,Do}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Co,$6;function Qp(){if($6)return Co;$6=1;function e(r){var n,t,i;return r===0?.04906224540690395:(r<0?n=-r:n=r,n<=1?(t=.04906224540690395+r*(-.09691175301595212+r*(-.4149833583594954+r*(-.4065671242119384+r*(-.1584135863906922+r*(-.024014982064857155+r*-.0010034668769627955))))),i=1+r*(3.0234982984646304+r*(3.4873958536072385+r*(1.9141558827442668+r*(.5071377386143635+r*(.05770397226904519+r*.001957681026011072)))))):(r=1/r,t=-.0010034668769627955+r*(-.024014982064857155+r*(-.1584135863906922+r*(-.4065671242119384+r*(-.4149833583594954+r*(-.09691175301595212+r*.04906224540690395))))),i=.001957681026011072+r*(.05770397226904519+r*(.5071377386143635+r*(1.9141558827442668+r*(3.4873958536072385+r*(3.0234982984646304+r*1)))))),t/i)}return Co=e,Co}/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Bo,w6;function Jp(){if(w6)return Bo;w6=1;function e(r){var n,t,i;return r===0?-.029232972183027003:(r<0?n=-r:n=r,n<=1?(t=-.029232972183027003+r*(.14421626775719232+r*(-.14244039073863127+r*(.05428096940550536+r*(-.008505359768683364+r*(.0004311713426792973+r*0))))),i=1+r*(-1.5016935605448505+r*(.846973248876495+r*(-.22009515181499575+r*(.02558279715597587+r*(-.0010066679553914337+r*-8271935218912905e-22)))))):(r=1/r,t=0+r*(.0004311713426792973+r*(-.008505359768683364+r*(.05428096940550536+r*(-.14244039073863127+r*(.14421626775719232+r*-.029232972183027003))))),i=-8271935218912905e-22+r*(-.0010066679553914337+r*(.02558279715597587+r*(-.22009515181499575+r*(.846973248876495+r*(-1.5016935605448505+r*1)))))),t/i)}return Bo=e,Bo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/detail/lgamma_small.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006-7, 2013-14.
* (C) Copyright Paul A. Bristow 2007, 2013-14.
* (C) Copyright Nikhar Agrawal 2013-14.
* (C) Copyright Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Ho,q6;function Zp(){if(q6)return Ho;q6=1;var e=rr(),r=Lr(),n=jp(),t=Qp(),i=Jp(),a=.15896368026733398,o=.5281534194946289,s=.45201730728149414;function u(l,f,v){var d,p,m,h;if(l<r)return-e(l);if(f===0||v===0)return 0;if(p=0,l>2){if(l>=3){do l-=1,v-=1,p+=e(l);while(l>=3);v=l-2}return m=v*(l+1),h=n(v),p+=m*a+m*h,p}return l<1&&(p+=-e(l),v=f,f=l,l+=1),l<=1.5?(m=t(f),d=f*v,p+=d*o+d*m,p):(m=v*f,h=i(-v),p+=m*s+m*h,p)}return Ho=u,Ho}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006-7, 2013-14.
* (C) Copyright Paul A. Bristow 2007, 2013-14.
* (C) Copyright Nikhar Agrawal 2013-14.
* (C) Copyright Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Go,b6;function zp(){if(b6)return Go;b6=1;var e=Nr(),r=ee(),n=qr(),t=X(),i=Zp();function a(o){return t(o)?NaN:o<0?o<-.5?e(1+o)-1:r(-n(o)+i(o+2,o+1,o)):o<2?r(i(o+1,o,o-1)):e(1+o)-1}return Go=a,Go}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Uo,R6;function xp(){if(R6)return Uo;R6=1;var e=zp();return Uo=e,Uo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Wo,y6;function r_(){if(y6)return Wo;y6=1;function e(r,n){var t,i,a,o;return t=-n,n=-n,i=r+1,a=1,s;function s(){return o=t/i,t*=n,a+=1,t/=a,i+=1,o}}return Wo=e,Wo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Xo,M6;function e_(){if(M6)return Xo;M6=1;var e=Yp(),r=pe(),n=xp(),t=r_();function i(a,o,s){var u,l,f,v,d;return l=n(a),f=(l+1)/a,v=e(o,a),l-=v,l/=a,d=t(a,o),v+=1,u=s?f:0,l=-v*r(d,{initialValue:(u-l)/v}),s&&(l=-l),[l,f]}return Xo=i,Xo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ko,L6;function Ve(){if(L6)return Ko;L6=1;var e=11754943508222875e-54;return Ko=e,Ko}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Vo,N6;function n_(){if(N6)return Vo;N6=1;var e=J(),r=Ve(),n=Lr(),t=1e6;function i(s,u,l){var f,v,d,p,m,h,c;if(f=typeof s.next=="function",c=f?s.next().value:s(),p=c[1],d=c[0],p===0&&(p=r),m=p,h=0,f===!0)do c=s.next().value,c&&(h=c[1]+c[0]*h,h===0&&(h=r),m=c[1]+c[0]/m,m===0&&(m=r),h=1/h,v=m*h,p*=v);while(e(v-1)>u&&--l);else do c=s(),c&&(h=c[1]+c[0]*h,h===0&&(h=r),m=c[1]+c[0]/m,m===0&&(m=r),h=1/h,v=m*h,p*=v);while(c&&e(v-1)>u&&--l);return d/p}function a(s,u,l){var f,v,d,p,m,h;if(f=typeof s.next=="function",h=f?s.next().value:s(),d=h[1],d===0&&(d=r),p=d,m=0,f===!0)do h=s.next().value,h&&(m=h[1]+h[0]*m,m===0&&(m=r),p=h[1]+h[0]/p,p===0&&(p=r),m=1/m,v=p*m,d*=v);while(h&&e(v-1)>u&&--l);else do h=s(),h&&(m=h[1]+h[0]*m,m===0&&(m=r),p=h[1]+h[0]/p,p===0&&(p=r),m=1/m,v=p*m,d*=v);while(h&&e(v-1)>u&&--l);return d}function o(s,u){var l,f,v;return f={},arguments.length>1&&(f=u),l=f.maxIter||t,v=f.tolerance||n,f.keep?a(s,v,l):i(s,v,l)}return Vo=o,Vo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Yo,I6;function t_(){if(I6)return Yo;I6=1;var e=J(),r=Lr(),n=Ve(),t=1e6;function i(s,u,l){var f,v,d,p,m,h;h=s(),m=h[1],v=h[0],m===0&&(m=n),d=m,p=0;do h=s(),h&&(p=h[1]+h[0]*p,p===0&&(p=n),d=h[1]+h[0]/d,d===0&&(d=n),p=1/p,f=d*p,m*=f);while(h&&e(f-1)>u&&--l);return v/m}function a(s,u,l){var f,v,d,p,m;m=s(),p=m[1],p===0&&(p=n),v=p,d=0;do m=s(),m&&(d=m[1]+m[0]*d,d===0&&(d=n),v=m[1]+m[0]/v,v===0&&(v=n),d=1/d,f=v*d,p*=f);while(m&&e(f-1)>u&&--l);return p}function o(s,u){var l,f,v;return f={},arguments.length>1&&(f=u),v=f.tolerance||r,l=f.maxIter||t,f.keep?a(s,v,l):i(s,v,l)}return Yo=o,Yo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var jo,E6;function I8(){if(E6)return jo;E6=1;var e=y8(),r=n_(),n=t_(),t;return e()?t=r:t=n,jo=t,jo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Qo,A6;function i_(){if(A6)return Qo;A6=1;function e(r,n){var t=n-r+1,i=r,a=0;return o;function o(){return a+=1,t+=2,[a*(i-a),t]}}return Qo=e,Qo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Jo,S6;function E8(){if(S6)return Jo;S6=1;var e=I8(),r=i_();function n(t,i){var a=r(t,i);return 1/(i-t+1+e(a))}return Jo=n,Jo}/**
* @license Apache-2.0
*
* Copyright (c) 2025 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Zo,P6;function a_(){if(P6)return Zo;P6=1;var e=yr(),r=Nr(),n=J(),t=ar(),i=rr(),a=up(),o=Wr(),s=Fr(),u=hp(),l=mp(),f=Mp(),v=Lp(),d=Gp(),p=N8(),m=Kp(),h=e_(),c=E8();function _(q,R,w,b){var E,N,A,I,M,g,$,y,L,F,S,O,T,k;switch($=0,y=b,g=R<30&&R<=q+1&&q<s,g?(T=e(R),L=T===R,A=L?!1:n(T-R)===.5):(L=!1,A=!1),L&&q>.6?(y=!y,N=0):A&&q>.2?(y=!y,N=1):q<a&&R>1?N=6:q>1e3&&(R<q||n(R-50)/q<1)?(y=!y,N=7):q<.5?-.4/i(q)<R?N=2:N=3:q<1.1?q*.75<R?N=2:N=3:(M=!1,w&&R>20&&(F=n((q-R)/R),R>200?20/R>F*F&&(M=!0):F<.4&&(M=!0)),M?N=5:q-1/(3*q)<R?N=2:(N=4,y=!y)),N){case 0:$=l(R,q),w===!1&&($*=r(R));break;case 1:$=f(R,q),w===!1&&($*=r(R));break;case 2:$=w?m(R,q):v(R,q),$!==0&&(I=0,E=!1,y&&(I=w?1:r(R),w||$>=1||o*$>I?(I/=$,w||R<1||o/R>I?(I*=-R,E=!0):I=0):I=0),$*=p(R,q,I)/R,E&&(y=!1,$=-$));break;case 3:y=!y,S=h(R,q,y),$=S[0],k=S[1],y=!1,w&&($/=k);break;case 4:$=w?m(R,q):v(R,q),$!==0&&($*=c(R,q));break;case 5:$=d(R,q),q>=R&&(y=!y);break;case 6:$=w?t(q,R)/r(R+1):t(q,R)/R,$*=1-R*q/(R+1);break;case 7:$=w?m(R,q):v(R,q),$/=q,$!==0&&($*=u(R,q));break}return w&&$>1&&($=1),y&&(O=w?1:r(R),$=O-$),$}return Zo=_,Zo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006-7, 2013-14.
* (C) Copyright Paul A. Bristow 2007, 2013-14.
* (C) Copyright Nikhar Agrawal 2013-14.
* (C) Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var zo,T6;function o_(){if(T6)return zo;T6=1;var e=ie(),r=ir(),n=rr(),t=Ge(),i=Fr(),a=tr(),o=Ue(),s=a_(),u=N8(),l=E8();function f(v,d,p,m){var h,c,_,q;return v<0||d<=0?NaN:(h=p===void 0?!0:p,_=m,d>=o&&!h?(_&&d*4<v?(q=d*n(v)-v,q+=n(l(d,v))):!_&&d>4*v?(q=d*n(v)-v,c=0,q+=n(u(d,v,c)/d)):(q=s(v,d,!0,_),q===0?_?(q=1+1/(12*d)+1/(288*d*d),q=n(q)-d+(d-.5)*n(d),q+=n(t)):(q=d*n(v)-v,c=0,q+=n(u(d,v,c)/d)):q=n(q)+e(d)),q>i?a:r(q)):s(v,d,h,_))}return zo=f,zo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var xo,k6;function A8(){if(k6)return xo;k6=1;var e=o_();return xo=e,xo}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_37_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
* (C) Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var rs,F6;function s_(){if(F6)return rs;F6=1;var e=ir(),r=ar(),n=rr(),t=Fr(),i=ae();function a(o,s){var u,l;return l=o*n(s),s>=1?l<t&&-s>i?u=r(s,o)*e(-s):o>=1?u=r(s/e(s/o),o):u=e(l-s):l>i?u=r(s,o)*e(-s):s/o<t?u=r(s/e(s/o),o):u=e(l-s),u}return rs=a,rs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006-7, 2013-14.
* Copyright Paul A. Bristow 2007, 2013-14.
* Copyright Nikhar Agrawal 2013-14.
* Copyright Christopher Kormanyos 2013-14.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var es,O6;function u_(){if(O6)return es;O6=1;var e=Ke(),r=ie(),n=Nr(),t=qr(),i=Z(),a=J(),o=ir(),s=ar(),u=Ur(),l=kr(),f=rr(),v=Fr(),d=ae(),p=me(),m=te();function h(c,_){var q,R,w,b,E,N,A;return w=c+p-.5,A=(_-c-p+.5)/w,c<1?_<=d?o(c*f(_)-_-r(c)):s(_,c)*o(-_)/n(c):(a(A*A*c)<=100&&c>150?(q=c*(t(A)-A)+_*(.5-p)/w,q=o(q)):(b=c*f(_/w),E=c-_,l(b,E)<=d||u(b,E)>=v?(R=E/c,l(b,E)/2>d&&u(b,E)/2<v?(N=s(_/w,c/2)*o(E/2),q=N*N):l(b,E)/4>d&&u(b,E)/4<v&&_>c?(N=s(_/w,c/4)*o(E/4),q=N*N,q*=q):R>d&&R<v?q=s(_*o(R)/w,c):q=o(b+E)):q=s(_/w,c)*o(E)),q*=i(w/m)/e(c),q)}return es=h,es}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var ns,D6;function l_(){if(D6)return ns;D6=1;var e=yl(),r=R8(),n=A8(),t=qr(),i=J(),a=ar(),o=rr(),s=Gr(),u=Lr(),l=s_(),f=u_(),v=new Array(30);function d(p,m,h,c,_,q,R){var w,b,E,N,A,I,M,g,$,y,L,F,S,O,T,k,P,K;if(I=m-1,P=p+I/2,c<.35?y=t(-c):y=o(h),K=-P*y,F=f(m,K),F<=s)return _;for(R?(w=F/e(p,m),w/=a(P,m)):w=l(m,K)/a(P,m),w*=q,v[0]=1,S=n(K,m,!0,!0),S/=F,N=_+w*S,E=1,M=y/2,M*=M,g=1,L=4*P*P,A=m,T=1;T<v.length;++T){for(E+=2,v[T]=0,$=m-T,b=3,O=1;O<T;++O)$=O*m-T,v[T]+=$*v[T-O]/r(b),b+=2;if(v[T]/=T,v[T]+=I/r(E),S=(A*(A+1)*S+(K+A+1)*g)/L,g*=M,A+=2,k=w*v[T]*S,N+=k,k>1){if(i(k)<i(u*N))break}else if(i(k/u)<i(N))break}return N}return ns=d,ns}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_37_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var ts,C6;function f_(){if(C6)return ts;C6=1;function e(r,n,t){var i,a;if(t===0)return 1;for(i=1,a=0;a<t;a++)i*=(r+a)/(n+a);return i}return ts=e,ts}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var is,B6;function v_(){if(B6)return is;B6=1;var e=J(),r=Ur();function n(t,i){return r(e(t),e(i))}return is=n,is}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var as,H6;function c_(){if(H6)return as;H6=1;var e=v_();return as=e,as}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var os,G6;function d_(){if(G6)return os;G6=1;var e=J(),r=kr();function n(t,i){return r(e(t),e(i))}return os=n,os}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ss,U6;function h_(){if(U6)return ss;U6=1;var e=d_();return ss=e,ss}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var us,W6;function Ll(){if(W6)return us;W6=1;var e=Ke(),r=c_(),n=h_(),t=ee(),i=qr(),a=Z(),o=J(),s=ir(),u=ar(),l=kr(),f=rr(),v=Fr(),d=ae(),p=me(),m=te();function h(c,_,q,R,w){var b,E,N,A,I,M,g,$,y,L,F,S,O,T;if(!w)return u(q,c)*u(R,_);if(O=c+_,A=c+p-.5,I=_+p-.5,M=O+p-.5,b=e(O),b/=e(c)*e(_),b*=a(I/m),b*=a(A/M),g=(q*_-R*A)/A,$=(R*c-q*I)/I,n(g,$)<.2)if(g*$>0||l(c,_)<1)o(g)<.1?b*=s(c*i(g)):b*=u(q*M/A,c),o($)<.1?b*=s(_*i($)):b*=u(R*M/I,_);else if(r(g,$)<.5)E=c<_,N=_/c,E&&N*$<.1||!E&&g/N>.1?(y=t(N*i($)),y=g+y+y*g,y=c*i(y),b*=s(y)):(y=t(i(g)/N),y=$+y+y*$,y=_*i(y),b*=s(y));else if(o(g)<o($))if(T=c*i(g)+_*f(R*M/I),T<=d||T>=v){if(T+=f(b),T>=v)return NaN;b=s(T)}else b*=s(T);else if(T=_*i($)+c*f(q*M/A),T<=d||T>=v){if(T+=f(b),T>=v)return NaN;b=s(T)}else b*=s(T);else if(F=q*M/A,S=R*M/I,g=c*f(F),$=_*f(S),g>=v||g<=d||$>=v||$<=d)if(c<_)if(L=u(S,_/c),y=c*(f(F)+f(L)),y<v&&y>d)b*=u(L*F,c);else{if($+=g+f(b),$>=v)return NaN;b=s($)}else if(L=u(F,c/_),y=(f(L)+f(S))*_,y<v&&y>d)b*=u(L*S,_);else{if($+=g+f(b),$>=v)return NaN;b=s($)}else b*=u(F,c)*u(S,_);return b}return us=h,us}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var ls,X6;function m_(){if(X6)return ls;X6=1;var e=I8(),r=Ll(),n={keep:!0,maxIter:1e3};function t(a,o,s,u){var l=0;return f;function f(){var v,d,p;return d=(a+l-1)*(a+o+l-1)*l*(o-l)*s*s,v=a+2*l-1,d/=v*v,p=l,p+=l*(o-l)*s/(a+2*l-1),p+=(a+l)*(a*u-o*s+1+l*(2-s))/(a+2*l+1),l+=1,[d,p]}}function i(a,o,s,u,l,f){var v,d,p;return v=r(a,o,s,u,l),f&&(f[1]=v),v===0?v:(p=t(a,o,s,u),d=e(p,n),v/d)}return ls=i,ls}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var fs,K6;function p_(){if(K6)return fs;K6=1;var e=9007199254740991;return fs=e,fs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var vs,V6;function __(){if(V6)return vs;V6=1;function e(r,n){var t=0,i;if(r===0)return n;if(n===0)return r;for(;(r&1)===0&&(n&1)===0;)r>>>=1,n>>>=1,t+=1;for(;(r&1)===0;)r>>>=1;for(;n;){for(;(n&1)===0;)n>>>=1;r>n&&(i=n,n=r,r=i),n-=r}return r<<t}return vs=e,vs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var cs,Y6;function g_(){if(Y6)return cs;Y6=1;function e(r,n){var t=1,i;if(r===0)return n;if(n===0)return r;for(;r%2===0&&n%2===0;)r/=2,n/=2,t*=2;for(;r%2===0;)r/=2;for(;n;){for(;n%2===0;)n/=2;r>n&&(i=n,n=r,r=i),n-=r}return t*r}return cs=e,cs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ds,j6;function $_(){if(j6)return ds;j6=1;var e=X(),r=ne(),n=tr(),t=fr(),i=w8(),a=__(),o=g_();function s(u,l){return e(u)||e(l)?NaN:u===n||l===n||u===t||l===t?NaN:r(u)&&r(l)?(u<0&&(u=-u),l<0&&(l=-l),u<=i&&l<=i?a(u,l):o(u,l)):NaN}return ds=s,ds}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var hs,Q6;function w_(){if(Q6)return hs;Q6=1;var e=$_();return hs=e,hs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ms,J6;function q_(){if(J6)return ms;J6=1;var e=p_(),r=tr(),n=ne(),t=X(),i=bl(),a=yr(),o=w_();function s(u,l){var f,v,d,p,m,h,c;if(t(u)||t(l))return NaN;if(!n(u)||!n(l))return NaN;if(l<0||(v=1,u<0&&(u=-u+l-1,i(l)&&(v*=-1)),l>u))return 0;if(l===0||l===u)return v;if(l===1||l===u-1)return v*u;for(u-l<l&&(l=u-l),c=a(e/u),f=1,m=1;m<=l&&!(f>c);m++)f*=u,f/=m,u-=1;return m>l?v*f:(d=s(u,l-m+1),d===r?v*d:(p=s(l,l-m+1),h=o(d,p),d/=h,p/=h,f/=p,v*f*d))}return ms=s,ms}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ps,Z6;function b_(){if(Z6)return ps;Z6=1;var e=q_();return ps=e,ps}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var _s,z6;function R_(){if(z6)return _s;z6=1;var e=b_(),r=yr(),n=ar(),t=Gr();function i(a,o,s,u){var l,f,v,d,p;if(f=n(s,a),f>t)for(d=f,p=r(a-1);p>o;p--)d*=(p+1)*u/((a-p)*s),f+=d;else if(v=r(a*s),v<=o+1&&(v=r(o+2)),f=n(s,v)*n(u,a-v),f*=e(r(a),r(v)),f===0)for(p=v-1;p>o;p--)f+=n(s,p)*n(u,a-p),f*=e(r(a),r(p));else{for(d=f,l=f,p=v-1;p>o;p--)d*=(p+1)*u/((a-p)*s),f+=d;for(d=l,p=v+1;p<=a;p++)d*=(a-p+1)*s/(p*u),f+=d}return f}return _s=i,_s}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var gs,x6;function y_(){if(x6)return gs;x6=1;var e=Ll();function r(n,t,i,a,o,s,u){var l,f,v,d;if(l=e(n,t,i,a,s),u&&(u[1]=l),l/=n,l===0)return l;for(v=1,f=1,d=0;d<o-1;++d)f*=(n+t+d)*i/(n+d+1),v+=f;return l*=v,l}return gs=r,gs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var $s,r4;function M_(){if(r4)return $s;r4=1;var e=Ke(),r=pe(),n=qr(),t=Z(),i=ir(),a=ar(),o=rr(),s=Gr(),u=Fr(),l=ae(),f=me(),v=te(),d={maxTerms:100};function p(h,c,_,q){var R=1-c,w=1;return b;function b(){var E=q/h;return h+=1,q*=R*_/w,w+=1,R+=1,E}}function m(h,c,_,q,R,w,b){var E,N,A,I,M,g,$,y;return R?($=h+c,N=h+f-.5,A=c+f-.5,I=$+f-.5,E=e($)/(e(h)*e(c)),M=o(I/A)*(c-.5),g=o(_*I/N)*h,M>l&&M<u&&g>l&&g<u?(h*c<A*10?E*=i((c-.5)*n(h/A)):E*=a(I/A,c-.5),E*=a(_*I/N,h),E*=t(N/v),w&&(w[1]=E*a(b,c))):(E=o(E)+M+g+(o(N)-1)/2,w&&(w[1]=i(E+c*o(b))),E=i(E))):E=a(_,h),E<s?q:(y=p(h,c,_,E),d.initialValue=q,r(y,d))}return $s=m,$s}var ws,e4;function S8(){if(e4)return ws;e4=1;var e=X(),r=ee(),n=yr(),t=qr(),i=wl(),a=He(),o=Z(),s=ir(),u=ar(),l=Ur(),f=kr(),v=Wr(),d=Gr(),p=w8(),m=Rl(),h=Ar(),c=l_(),_=f_(),q=Ll(),R=m_(),w=R_(),b=y_(),E=M_(),N=1/h;function A(I,M,g,$,y,L,F,S){var O,T,k,P,K,D,U,V,Q,C,H,B;if(B=1-I,U=S,V=S+F,L[V]=-1,e(I)||I<0||I>1)return L[U]=NaN,L[V]=NaN,L;if($){if(M<0||g<0)return L[U]=NaN,L[V]=NaN,L;if(M===0){if(g===0)return L[U]=NaN,L[V]=NaN,L;if(g>0)return L[U]=y?0:1,L}else if(g===0&&M>0)return L[U]=y?1:0,L}else if(M<=0||g<=0)return L[U]=NaN,L[V]=NaN,L;return I===0?(M===1?L[V]=1:L[V]=M<1?v/2:d*2,y?(L[U]=$?1:a(M,g),L):(L[U]=0,L)):I===1?(g===1?L[V]=1:L[V]=g<1?v/2:d*2,y?L[U]=0:L[U]=$?1:a(M,g),L):M===.5&&g===.5?(L[V]=N*o(B*I),H=i(o(y?B:I)),H/=m,$||(H*=h),L[U]=H,L):(M===1&&(D=g,g=M,M=D,D=B,B=I,I=D,y=!y),g===1?M===1?(L[U]=y?B:I,L[V]=1,L):(L[V]=M*u(I,M-1),B<.5?H=y?-r(M*t(-B)):s(M*t(-B)):H=y?-(u(I,M)-1):u(I,M),$||(H/=M),L[U]=H,L):(f(M,g)<=1?(I>.5&&(D=g,g=M,M=D,D=B,B=I,I=D,y=!y),l(M,g)<=1?M>=f(.2,g)||u(I,M)<=.9?y?(k=-($?1:a(M,g)),y=!1,k=-E(M,g,I,k,$,L,B)):k=E(M,g,I,0,$,L,B):(D=g,g=M,M=D,D=B,B=I,I=D,y=!y,B>=.3?y?(k=-($?1:a(M,g)),y=!1,k=-E(M,g,I,k,$,L,B)):k=E(M,g,I,0,$,L,B):($?T=1:T=_(M+g,M,20),k=b(M,g,I,B,20,$,L),y?(k-=$?1:a(M,g),y=!1,k=-c(M+20,g,I,B,k,T,$)):k=c(M+20,g,I,B,k,T,$))):g<=1||I<.1&&u(g*I,M)<=.7?y?(k=-($?1:a(M,g)),y=!1,k=-E(M,g,I,k,$,L,B)):k=E(M,g,I,0,$,L,B):(D=g,g=M,M=D,D=B,B=I,I=D,y=!y,B>=.3?y?(k=-($?1:a(M,g)),y=!1,k=-E(M,g,I,k,$,L,B)):k=E(M,g,I,0,$,L,B):M>=15?y?(k=-($?1:a(M,g)),y=!1,k=-c(M,g,I,B,k,1,$)):k=c(M,g,I,B,0,1,$):($?T=1:T=_(M+g,M,20),k=b(M,g,I,B,20,$,L),y?(k-=$?1:a(M,g),y=!1,k=-c(M+20,g,I,B,k,T,$)):k=c(M+20,g,I,B,k,T,$)))):(M<g?O=M-(M+g)*I:O=(M+g)*B-g,O<0&&(D=g,g=M,M=D,D=B,B=I,I=D,y=!y),g<40?n(M)===M&&n(g)===g&&M<p-100?(Q=M-1,C=g+Q,k=w(C,Q,I,B),$||(k*=a(M,g))):g*I<=.7?y?(k=-($?1:a(M,g)),y=!1,k=-E(M,g,I,k,$,L,B)):k=E(M,g,I,0,$,L,B):M>15?(C=n(g),C===g&&(C-=1),P=g-C,$?T=1:T=_(M+P,P,C),k=b(P,M,B,I,C,$),k=c(M,P,I,B,k,1,$),k/=T):$?(C=n(g),P=g-C,P<=0&&(C-=1,P+=1),k=b(P,M,B,I,C,$),k+=b(M,P,I,B,20,$),y&&(k-=1),k=c(M+20,P,I,B,k,1,$),y&&(k=-k,y=!1)):k=R(M,g,I,B,$,L):k=R(M,g,I,B,$,L)),L[V]<0&&(L[V]=q(M,g,I,B,!0)),K=B*I,L[V]!==0&&(v*K<L[V]?L[V]=v/2:L[V]/=K),L[U]=y?($?1:a(M,g))-k:k,L))}return ws=A,ws}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qs,n4;function L_(){if(n4)return qs;n4=1;var e=S8();function r(n,t,i,a,o){return e(n,t,i,a,o,[0,0],1,0)}return qs=r,qs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var bs,t4;function P8(){if(t4)return bs;t4=1;var e=vr(),r=L_(),n=S8();return e(r,"assign",n),bs=r,bs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Rs,i4;function N_(){if(i4)return Rs;i4=1;var e=P8().assign;function r(n,t,i,a,o){var s=[0,0];return a=a!==!1,o=o===!0,e(n,t,i,a,o,s,1,0),s[0]}return Rs=r,Rs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ys,a4;function _e(){if(a4)return ys;a4=1;var e=N_();return ys=e,ys}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ms,o4;function I_(){if(o4)return Ms;o4=1;var e=_e(),r=X();function n(t,i,a){return r(t)||r(i)||r(a)||i<=0||a<=0?NaN:t<=0?0:t>=1?1:e(t,i,a)}return Ms=n,Ms}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ls,s4;function E_(){if(s4)return Ls;s4=1;function e(r){return n;function n(){return r}}return Ls=e,Ls}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ns,u4;function br(){if(u4)return Ns;u4=1;var e=E_();return Ns=e,Ns}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Is,l4;function A_(){if(l4)return Is;l4=1;var e=br(),r=_e(),n=X();function t(i,a){if(n(i)||n(a)||i<=0||a<=0)return e(NaN);return o;function o(s){return n(s)?NaN:s<=0?0:s>=1?1:r(s,i,a)}}return Is=t,Is}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Es,f4;function S_(){if(f4)return Es;f4=1;var e=vr(),r=I_(),n=A_();return e(r,"factory",n),Es=r,Es}var P_=S_(),sl=Mr(P_);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var As,v4;function T8(){if(v4)return As;v4=1;var e=.9189385332046728;return As=e,As}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The code is adapted from the Fortran routine from the FNLIB library of the [SLATEC Common Mathematical Library]{@link https://netlib.org/slatec/fnlib/dcsevl.f}.
*
* The original code was developed by W. Fullerton of Los Alamos Scientific Laboratory, a governmental institution, and is therefore public domain.
*/var Ss,c4;function T_(){if(c4)return Ss;c4=1;var e=[1276642195630063e-46,-3401102254316749e-45,1025680058010471e-43,-35475981581010704e-43,14292273559424982e-41,-6831888753985767e-39,39628370610464347e-38,-2868042435334643e-35,2683181998482699e-33,-3399615005417722e-31,6221098041892606e-29,-1809129475572494e-26,981082564692473e-23,-1384948176067564e-20,.16663894804518634],r=e.length;function n(t){var i,a,o,s,u;if(t<-1.1||t>1.1)return NaN;for(o=0,s=0,i=2*t,u=0;u<r;u++)a=o,o=s,s=i*o-a+e[u];return(s-a)*.5}return Ss=n,Ss}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The code is adapted from the Fortran routine from the FNLIB library of the [SLATEC Common Mathematical Library]{@link https://netlib.org/fn/d9lgmc.f}.
*
* The original code was developed by W. Fullerton of Los Alamos Scientific Laboratory, a governmental institution, and is therefore public domain.
*/var Ps,d4;function k_(){if(d4)return Ps;d4=1;var e=ar(),r=T_(),n=9490626562425156e-8,t=3745194030963158e291;function i(a){return a<10?NaN:a>=t?0:a<n?r(2*e(10/a,2)-1)/a:1/(a*12)}return Ps=i,Ps}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The code is adapted from the Fortran routine from the FNLIB library of the [SLATEC Common Mathematical Library]{@link https://www.netlib.org/slatec/fnlib/albeta.f}.
*
* The original code was developed by W. Fullerton of Los Alamos Scientific Laboratory, a governmental institution, and is therefore public domain.
*/var Ts,h4;function F_(){if(h4)return Ts;h4=1;var e=ie(),r=qr(),n=Nr(),t=Ur(),i=kr(),a=rr(),o=T8(),s=fr(),u=tr(),l=k_();function f(v,d){var p,m,h;return m=i(v,d),h=t(v,d),m<0?NaN:m===0?u:h===u?s:m>=10?(p=l(m)+l(h)-l(m+h),-.5*a(h)+o+p+(m-.5)*a(m/(m+h))+h*r(-m/(m+h))):h>=10?(p=l(h)-l(m+h),e(m)+p+m-m*a(m+h)+(h-.5)*r(-m/(m+h))):a(n(m)*(n(h)/n(m+h)))}return Ts=f,Ts}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ks,m4;function k8(){if(m4)return ks;m4=1;var e=F_();return ks=e,ks}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Fs,p4;function O_(){if(p4)return Fs;p4=1;var e=k8(),r=X(),n=qr(),t=ir(),i=rr(),a=tr();function o(s,u,l){var f;return r(s)||r(u)||r(l)||u<=0||l<=0?NaN:s<0||s>1?0:s===0?u<1?a:u>1?0:l:s===1?l<1?a:l>1?0:u:(f=(u-1)*i(s),f+=(l-1)*n(-s),f-=e(u,l),t(f))}return Fs=o,Fs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Os,_4;function D_(){if(_4)return Os;_4=1;var e=br(),r=k8(),n=X(),t=qr(),i=ir(),a=rr(),o=tr();function s(u,l){var f;if(n(u)||n(l)||u<=0||l<=0)return e(NaN);return f=r(u,l),v;function v(d){var p;return n(d)?NaN:d<0||d>1?0:d===0?u<1?o:u>1?0:l:d===1?l<1?o:l>1?0:u:(p=-f,p+=(u-1)*a(d),p+=(l-1)*t(-d),i(p))}}return Os=s,Os}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ds,g4;function C_(){if(g4)return Ds;g4=1;var e=vr(),r=O_(),n=D_();return e(r,"factory",n),Ds=r,Ds}var B_=C_(),H_=Mr(B_);/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Cs,$4;function G_(){if($4)return Cs;$4=1;function e(r){var n,t,i;return r===0?-.0005087819496582806:(r<0?n=-r:n=r,n<=1?(t=-.0005087819496582806+r*(-.008368748197417368+r*(.03348066254097446+r*(-.012692614766297404+r*(-.03656379714117627+r*(.02198786811111689+r*(.008226878746769157+r*(-.005387729650712429+r*(0+r*0)))))))),i=1+r*(-.9700050433032906+r*(-1.5657455823417585+r*(1.5622155839842302+r*(.662328840472003+r*(-.7122890234154284+r*(-.05273963823400997+r*(.07952836873415717+r*(-.0023339375937419+r*.0008862163904564247))))))))):(r=1/r,t=0+r*(0+r*(-.005387729650712429+r*(.008226878746769157+r*(.02198786811111689+r*(-.03656379714117627+r*(-.012692614766297404+r*(.03348066254097446+r*(-.008368748197417368+r*-.0005087819496582806)))))))),i=.0008862163904564247+r*(-.0023339375937419+r*(.07952836873415717+r*(-.05273963823400997+r*(-.7122890234154284+r*(.662328840472003+r*(1.5622155839842302+r*(-1.5657455823417585+r*(-.9700050433032906+r*1))))))))),t/i)}return Cs=e,Cs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Bs,w4;function U_(){if(w4)return Bs;w4=1;function e(r){var n,t,i;return r===0?-.20243350835593876:(r<0?n=-r:n=r,n<=1?(t=-.20243350835593876+r*(.10526468069939171+r*(8.3705032834312+r*(17.644729840837403+r*(-18.851064805871424+r*(-44.6382324441787+r*(17.445385985570866+r*(21.12946554483405+r*-3.6719225470772936))))))),i=1+r*(6.242641248542475+r*(3.971343795334387+r*(-28.66081804998+r*(-20.14326346804852+r*(48.560921310873994+r*(10.826866735546016+r*(-22.643693341313973+r*1.7211476576120028)))))))):(r=1/r,t=-3.6719225470772936+r*(21.12946554483405+r*(17.445385985570866+r*(-44.6382324441787+r*(-18.851064805871424+r*(17.644729840837403+r*(8.3705032834312+r*(.10526468069939171+r*-.20243350835593876))))))),i=1.7211476576120028+r*(-22.643693341313973+r*(10.826866735546016+r*(48.560921310873994+r*(-20.14326346804852+r*(-28.66081804998+r*(3.971343795334387+r*(6.242641248542475+r*1)))))))),t/i)}return Bs=e,Bs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Hs,q4;function W_(){if(q4)return Hs;q4=1;function e(r){var n,t,i;return r===0?-.1311027816799519:(r<0?n=-r:n=r,n<=1?(t=-.1311027816799519+r*(-.16379404719331705+r*(.11703015634199525+r*(.38707973897260434+r*(.3377855389120359+r*(.14286953440815717+r*(.029015791000532906+r*(.0021455899538880526+r*(-6794655751811263e-22+r*(28522533178221704e-24+r*-681149956853777e-24))))))))),i=1+r*(3.4662540724256723+r*(5.381683457070069+r*(4.778465929458438+r*(2.5930192162362027+r*(.848854343457902+r*(.15226433829533179+r*(.011059242293464892+r*(0+r*(0+r*0)))))))))):(r=1/r,t=-681149956853777e-24+r*(28522533178221704e-24+r*(-6794655751811263e-22+r*(.0021455899538880526+r*(.029015791000532906+r*(.14286953440815717+r*(.3377855389120359+r*(.38707973897260434+r*(.11703015634199525+r*(-.16379404719331705+r*-.1311027816799519))))))))),i=0+r*(0+r*(0+r*(.011059242293464892+r*(.15226433829533179+r*(.848854343457902+r*(2.5930192162362027+r*(4.778465929458438+r*(5.381683457070069+r*(3.4662540724256723+r*1)))))))))),t/i)}return Hs=e,Hs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Gs,b4;function X_(){if(b4)return Gs;b4=1;function e(r){var n,t,i;return r===0?-.0350353787183178:(r<0?n=-r:n=r,n<=1?(t=-.0350353787183178+r*(-.0022242652921344794+r*(.018557330651423107+r*(.009508047013259196+r*(.0018712349281955923+r*(.00015754461742496055+r*(460469890584318e-20+r*(-2304047769118826e-25+r*26633922742578204e-28))))))),i=1+r*(1.3653349817554064+r*(.7620591645536234+r*(.22009110576413124+r*(.03415891436709477+r*(.00263861676657016+r*(7646752923027944e-20+r*(0+r*0)))))))):(r=1/r,t=26633922742578204e-28+r*(-2304047769118826e-25+r*(460469890584318e-20+r*(.00015754461742496055+r*(.0018712349281955923+r*(.009508047013259196+r*(.018557330651423107+r*(-.0022242652921344794+r*-.0350353787183178))))))),i=0+r*(0+r*(7646752923027944e-20+r*(.00263861676657016+r*(.03415891436709477+r*(.22009110576413124+r*(.7620591645536234+r*(1.3653349817554064+r*1)))))))),t/i)}return Gs=e,Gs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Us,R4;function K_(){if(R4)return Us;R4=1;function e(r){var n,t,i;return r===0?-.016743100507663373:(r<0?n=-r:n=r,n<=1?(t=-.016743100507663373+r*(-.0011295143874558028+r*(.001056288621524929+r*(.00020938631748758808+r*(14962478375834237e-21+r*(44969678992770644e-23+r*(4625961635228786e-24+r*(-2811287356288318e-29+r*9905570997331033e-32))))))),i=1+r*(.5914293448864175+r*(.1381518657490833+r*(.016074608709367652+r*(.0009640118070051656+r*(27533547476472603e-21+r*(282243172016108e-21+r*(0+r*0)))))))):(r=1/r,t=9905570997331033e-32+r*(-2811287356288318e-29+r*(4625961635228786e-24+r*(44969678992770644e-23+r*(14962478375834237e-21+r*(.00020938631748758808+r*(.001056288621524929+r*(-.0011295143874558028+r*-.016743100507663373))))))),i=0+r*(0+r*(282243172016108e-21+r*(27533547476472603e-21+r*(.0009640118070051656+r*(.016074608709367652+r*(.1381518657490833+r*(.5914293448864175+r*1)))))))),t/i)}return Us=e,Us}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_81_0/boost/math/special_functions/detail/erf_inv.hpp}. This implementation follows the original, but has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Ws,y4;function V_(){if(y4)return Ws;y4=1;var e=X(),r=Z(),n=rr(),t=tr(),i=fr(),a=G_(),o=U_(),s=W_(),u=X_(),l=K_(),f=.08913147449493408,v=2.249481201171875,d=.807220458984375,p=.9399557113647461,m=.9836282730102539;function h(c){var _,q,R,w,b;return e(c)?NaN:c===0?t:c===2?i:c===1?0:c>2||c<0?NaN:(c>1?(_=-1,R=2-c):(_=1,R=c),c=1-R,c<=.5?(w=c*(c+10),b=a(c),_*(w*f+w*b)):R>=.25?(w=r(-2*n(R)),R-=.25,b=o(R),_*(w/(v+b))):(R=r(-n(R)),R<3?(q=R-1.125,b=s(q),_*(d*R+b*R)):R<6?(q=R-3,b=u(q),_*(p*R+b*R)):(q=R-6,b=l(q),_*(m*R+b*R))))}return Ws=h,Ws}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Xs,M4;function ge(){if(M4)return Xs;M4=1;var e=V_();return Xs=e,Xs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C code, long comment, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
*
* ```text
* Copyright 1984, 1995, 2000 by Stephen L. Moshier
*
* Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
*
* Stephen L. Moshier
* moshier@na-net.ornl.gov
* ```
*/var Ks,L4;function Y_(){if(L4)return Ks;L4=1;var e=X(),r=wl(),n=Z(),t=p8(),i=6123233995736766e-32;function a(o){var s;return e(o)?NaN:o<-1||o>1?NaN:o>.5?2*r(n(.5-.5*o)):(s=t-r(o),s+=i,s+=t,s)}return Ks=a,Ks}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Vs,N4;function j_(){if(N4)return Vs;N4=1;var e=Y_();return Vs=e,Vs}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ys,I4;function Nl(){if(I4)return Ys;I4=1;var e=1.4142135623730951;return Ys=e,Ys}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var js,E4;function Q_(){if(E4)return js;E4=1;function e(r){return r===0?.16666666666666666:.16666666666666666+r*.16666666666666666}return js=e,js}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Qs,A4;function J_(){if(A4)return Qs;A4=1;function e(r){return r===0?.058333333333333334:.058333333333333334+r*(.06666666666666667+r*.008333333333333333)}return Qs=e,Qs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Js,S4;function Z_(){if(S4)return Js;S4=1;function e(r){return r===0?.0251984126984127:.0251984126984127+r*(.026785714285714284+r*(.0017857142857142857+r*.0001984126984126984))}return Js=e,Js}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Zs,P4;function z_(){if(P4)return Zs;P4=1;function e(r){return r===0?.012039792768959435:.012039792768959435+r*(.010559964726631394+r*(-.0011078042328042327+r*(.0003747795414462081+r*27557319223985893e-22)))}return Zs=e,Zs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var zs,T4;function x_(){if(T4)return zs;T4=1;function e(r){return r===0?.003837005972422639:.003837005972422639+r*(.00610392115600449+r*(-.0016095979637646305+r*(.0005945867404200738+r*(-6270542728876062e-20+r*2505210838544172e-23))))}return zs=e,zs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var xs,k4;function rg(){if(k4)return xs;k4=1;function e(r){return r===0?.0032177478835464946:.0032177478835464946+r*(.0010898206731540065+r*(-.0012579159844784845+r*(.0006908420797309686+r*(-.00016376804137220805+r*(154012654012654e-19+r*16059043836821613e-26)))))}return xs=e,xs}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ru,F4;function eg(){if(F4)return ru;F4=1;function e(r){return r===0?.001743826229834001:.001743826229834001+r*(3353097688001788e-20+r*(-.0007624513544032393+r*(.0006451304695145635+r*(-.000249472580470431+r*(49255746366361444e-21+r*(-39851014346715405e-22+r*7647163731819816e-28))))))}return ru=e,ru}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var eu,O4;function ng(){if(O4)return eu;O4=1;function e(r){return r===0?.0009647274732138864:.0009647274732138864+r*(-.0003110108632631878+r*(-.00036307660358786886+r*(.0005140660578834113+r*(-.00029133414466938067+r*(9086710793521991e-20+r*(-15303004486655377e-21+r*(10914179173496788e-22+r*28114572543455206e-31)))))))}return eu=e,eu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var nu,D4;function tg(){if(D4)return nu;D4=1;function e(r){return r===0?.0005422926281312969:.0005422926281312969+r*(-.0003694266780000966+r*(-.00010230378073700413+r*(.00035764655430568635+r*(-.00028690924218514614+r*(.00012645437628698076+r*(-33202652391372056e-21+r*(4890304529197534e-21+r*(-3123956959982987e-22+r*822063524662433e-32))))))))}return nu=e,nu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var tu,C4;function ig(){if(C4)return tu;C4=1;var e=yl(),r=Or(),n=Z(),t=Ar(),i=Q_(),a=J_(),o=Z_(),s=z_(),u=x_(),l=rg(),f=eg(),v=ng(),d=tg(),p=0,m=[1,0,0,0,0,0,0,0,0,0];function h(c,_){var q,R;return R=e(c/2,.5)*n(c*t)*(_-.5),q=1/c,m[1]=i(q),m[2]=a(q),m[3]=o(q),m[4]=s(q),m[5]=u(q),m[6]=l(q),m[7]=f(q),m[8]=v(q),m[9]=d(q),p+R*r(m,R*R)}return tu=h,tu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var iu,B4;function ag(){if(B4)return iu;B4=1;var e=yl(),r=Or(),n=Z(),t=ar(),i=Ar(),a=[0,0,0,0,0,0,0];function o(s,u){var l,f,v,d,p,m,h,c;return c=e(s/2,.5)*n(s*i)*u,d=s+2,p=s+4,m=s+6,a[0]=1,a[1]=-(s+1)/(2*d),d*=s+2,a[2]=-s*(s+1)*(s+3)/(8*d*p),d*=s+2,a[3]=-s*(s+1)*(s+5)*((3*s+7)*s-2)/(48*d*p*m),d*=s+2,p*=s+4,a[4]=-s*(s+1)*(s+7)*(((((15*s+154)*s+465)*s+286)*s-336)*s+64)/(384*d*p*m*(s+8)),d*=s+2,a[5]=-s*(s+1)*(s+3)*(s+9)*((((((35*s+452)*s+1573)*s+600)*s-2020)*s+928)*s-128)/(1280*d*p*m*(s+8)*(s+10)),d*=s+2,p*=s+4,m*=s+6,a[6]=-s*(s+1)*(s+11)*(((((((((((945*s+31506)*s+425858)*s+2980236)*s+11266745)*s+20675018)*s+7747124)*s-22574632)*s-8565600)*s+18108416)*s-7099392)*s+884736)/(46080*d*p*m*(s+8)*(s+10)*(s+12)),h=n(s),v=t(h*c,1/s),f=v*v,l=r(a,f),l*=h,l/=v,-l}return iu=o,iu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var au,H4;function og(){if(H4)return au;H4=1;var e=ge(),r=ee(),n=Z(),t=ar(),i=Rl(),a=Nl();function o(s,u){var l,f,v,d,p,m,h;return s>1e20?-e(2*u)*a:(l=1/(s-.5),f=48/(l*l),v=((20700*l/f-98)*l-16)*l+96.36,d=((94.5/(f+v)-3)/f+1)*n(l*i)*s,h=t(d*2*u,2/s),h>.05+l?(m=-e(2*u)*a,h=m*m,s<5&&(v+=.3*(s-4.5)*(m+.6)),v+=(((.05*d*m-5)*m-7)*m-2)*m+f,h=(((((.4*h+6.3)*h+36)*h+94.5)/v-h-3)/f+1)*m,h=r(l*h*h)):h=((1/(((s+6)/(s*h)-.089*d-.822)*(s+2)*3)+.5/(s+4))*h-1)*(s+1)/(s+2)+1/h,p=n(s*h),-p)}return au=o,au}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var ou,G4;function sg(){if(G4)return ou;G4=1;var e=ge(),r=yr(),n=re(),t=m8(),i=j_(),a=Z(),o=J(),s=Ml(),u=ar(),l=he(),f=Nl(),v=Ar(),d=ig(),p=ag(),m=og(),h=268435456,c=1/3,_=106/3,q=.8549879733383485;function R(w,b,E){var N,A,I,M,g,$,y,L,F,S,O,T,k,P,K,D;if(g=0,b>E?(y=E,E=b,b=y,M=!0):M=!1,r(w)===w&&w<20)switch(A=n(1,_),r(w)){case 1:b===.5?g=0:g=-s(v*b)/l(v*b);break;case 2:g=(2*b-1)/a(2*b*E);break;case 4:$=4*b*E,I=a($),k=4*s(i(I)/3)/I,P=a(k-4),g=b-.5<0?-P:P;break;case 6:if(b<1e-150)return(M?-1:1)*m(w,b);K=4*(b-b*b),D=u(K,c),T=6*(1+q*(1/D-1));do F=T*T,S=F*F,O=T*S,L=T,T=2*(8*K*O-270*F+2187)/(5*(4*K*S-216*T-243));while(o((T-L)/T)>A);T=a(T-w),g=b-.5<0?-T:T;break;default:w>h?g=e(2*b)*f:w<3?(N=.2742-w*.0242143,b>N?g=d(w,b):g=p(w,b)):(N=n(1,t(w/-.654)),b>N?g=m(w,b):g=p(w,b))}else w>h?g=-e(2*b)*f:w<3?(N=.2742-w*.0242143,b>N?g=d(w,b):g=p(w,b)):(N=n(1,t(w/-.654)),b>N?g=m(w,b):g=p(w,b));return M?-g:g}return ou=R,ou}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var su,U4;function ug(){if(U4)return su;U4=1;var e=sg();function r(n,t,i){var a,o,s,u;return o=t/2,s=1-o,a=n*2,u=e(a,o,s),i&&(i.value=u*u/(a+u*u)),a/(a+u*u)}return su=r,su}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var uu,W4;function lg(){if(W4)return uu;W4=1;var e=Or(),r=ge(),n=Z(),t=ir(),i=Nl(),a=[0,0,0,0,0,0,0],o=[0,0,0,0];function s(u,l,f){var v,d,p,m,h,c,_;return v=r(2*f),v/=-n(u/2),o[0]=v,c=l-u,m=c*c,h=m*c,a[0]=-c*i/2,a[1]=(1-2*c)/8,a[2]=-(c*i/48),a[3]=-1/192,a[4]=-c*i/3840,a[5]=0,a[6]=0,o[1]=e(a,v),a[0]=c*i*(3*c-2)/12,a[1]=(20*m-12*c+1)/128,a[2]=c*i*(20*c-1)/960,a[3]=(16*m+30*c-15)/4608,a[4]=c*i*(21*c+32)/53760,a[5]=(-(32*m)+63)/368640,a[6]=-c*i*(120*c+17)/25804480,o[2]=e(a,v),a[0]=c*i*(-75*m+80*c-16)/480,a[1]=(-1080*h+868*m-90*c-45)/9216,a[2]=c*i*(-1190*m+84*c+373)/53760,a[3]=(-2240*h-2508*m+2100*c-165)/368640,a[4]=0,a[5]=0,a[6]=0,o[3]=e(a,v),p=e(o,1/u),d=p*p,_=-t(-d/2),d===0?.5:(1+p*n((1+_)/d))/2}return uu=s,uu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var lu,X4;function F8(){if(X4)return lu;X4=1;var e=rr(),r=Wr(),n=r/4;function t(i,a){return o;function o(s){var u,l,f;return f=1-s,f===0?[-n,-n]:s===0?[-n,-n]:(l=e(s)+a*e(f)+i,u=1/s-a/f,[l,u])}}return lu=t,lu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var fu,K4;function fg(){if(K4)return fu;K4=1;var e=X();function r(n){return n===0||e(n)?n:n<0?-1:1}return fu=r,fu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var vu,V4;function Ye(){if(V4)return vu;V4=1;var e=fg();return vu=e,vu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/tools/roots.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var cu,Y4;function O8(){if(Y4)return cu;Y4=1;var e=Ye(),r=J(),n=re(),t=Wr();function i(a,o,s,u,l,f){var v,d,p,m,h,c,_,q,R,w;R=0,v=0,h=o,m=n(1,1-l),_=t,d=t,p=t,c=f;do{if(v=R,p=d,d=_,q=a(h),R=q[0],w=q[1],c-=1,R===0)break;if(w===0?(v===0&&(h===s?o=u:o=s,v=a(o),_=o-h),e(v)*e(R)<0?_<0?_=(h-s)/2:_=(h-u)/2:_<0?_=(h-u)/2:_=(h-s)/2):_=R/w,r(_*2)>r(p)&&(_=_>0?(h-s)/2:(h-u)/2),o=h,h-=_,h<=s){if(_=.5*(o-s),h=o-_,h===s||h===u)break}else if(h>=u&&(_=.5*(o-u),h=o-_,h===s||h===u))break;_>0?u=o:s=o}while(c&&r(h*m)<r(_));return h}return cu=i,cu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var du,j4;function vg(){if(j4)return du;j4=1;function e(r){return r===0?-1:-1+r*(-5+r*5)}return du=e,du}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var hu,Q4;function cg(){if(Q4)return hu;Q4=1;function e(r){return r===0?1:1+r*(21+r*(-69+r*46))}return hu=e,hu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var mu,J4;function dg(){if(J4)return mu;J4=1;function e(r){return r===0?7:7+r*(-2+r*(33+r*(-62+r*31)))}return mu=e,mu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var pu,Z4;function hg(){if(Z4)return pu;Z4=1;function e(r){return r===0?25:25+r*(-52+r*(-17+r*(88+r*(-115+r*46))))}return pu=e,pu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _u,z4;function mg(){if(z4)return _u;z4=1;function e(r){return r===0?7:7+r*(12+r*(-78+r*52))}return _u=e,_u}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var gu,x4;function pg(){if(x4)return gu;x4=1;function e(r){return r===0?-7:-7+r*(2+r*(183+r*(-370+r*185)))}return gu=e,gu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $u,r5;function _g(){if(r5)return $u;r5=1;function e(r){return r===0?-533:-533+r*(776+r*(-1835+r*(10240+r*(-13525+r*5410))))}return $u=e,$u}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var wu,e5;function gg(){if(e5)return wu;e5=1;function e(r){return r===0?-1579:-1579+r*(3747+r*(-3372+r*(-15821+r*(45588+r*(-45213+r*15071)))))}return wu=e,wu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var qu,n5;function $g(){if(n5)return qu;n5=1;function e(r){return r===0?449:449+r*(-1259+r*(-769+r*(6686+r*(-9260+r*3704))))}return qu=e,qu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var bu,t5;function wg(){if(t5)return bu;t5=1;function e(r){return r===0?63149:63149+r*(-151557+r*(140052+r*(-727469+r*(2239932+r*(-2251437+r*750479)))))}return bu=e,bu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ru,i5;function qg(){if(i5)return Ru;i5=1;function e(r){return r===0?29233:29233+r*(-78755+r*(105222+r*(146879+r*(-1602610+r*(3195183+r*(-2554139+r*729754))))))}return Ru=e,Ru}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var yu,a5;function bg(){if(a5)return yu;a5=1;function e(r){return r===0?1:1+r*(-13+r*13)}return yu=e,yu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Mu,o5;function Rg(){if(o5)return Mu;o5=1;function e(r){return r===0?1:1+r*(21+r*(-69+r*46))}return Mu=e,Mu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var Lu,s5;function yg(){if(s5)return Lu;s5=1;var e=Or(),r=ge(),n=J(),t=ir(),i=rr(),a=Z(),o=he(),s=Ml(),u=F8(),l=O8(),f=vg(),v=cg(),d=dg(),p=hg(),m=mg(),h=pg(),c=_g(),_=gg(),q=$g(),R=wg(),w=qg(),b=bg(),E=Rg(),N=[0,0,0,0,0,0],A=[0,0,0,0];function I(M,g,$){var y,L,F,S,O,T,k,P,K,D,U,V,Q,C,H,B,or,er,W,j;return O=r(2*M)/-a(g/2),er=o($),or=s($),A[0]=O,H=er*er,B=or*or,Q=er*or,V=Q*Q,U=V*Q,D=V*V,K=V*U,P=U*U,k=D*U,N[0]=(2*H-1)/(3*Q),N[1]=-f(H)/(36*V),N[2]=v(H)/(1620*U),N[3]=d(H)/(6480*D),N[4]=p(H)/(90720*K),N[5]=0,A[1]=e(N,O),N[0]=-m(H)/(405*U),N[1]=h(H)/(2592*D),N[2]=-c(H)/(204120*K),N[3]=-_(H)/(2099520*P),N[4]=0,N[5]=0,A[2]=e(N,O),N[0]=q(H)/(102060*K),N[1]=-R(H)/(20995200*P),N[2]=w(H)/(36741600*k),N[3]=0,N[4]=0,N[5]=0,A[3]=e(N,O),T=e(A,1/g),F=or/er,F*=F,C=-(T*T)/(2*H)+i(H)+B*i(B)/H,n(T)<.7?(N[0]=H,N[1]=Q,N[2]=(1-2*H)/3,N[3]=b(H)/(36*Q),N[4]=E(H)/(270*V),N[5]=0,j=e(N,T)):(W=t(C),N[0]=W,N[1]=F,N[2]=0,N[3]=3*F*(3*F+1)/6,N[4]=4*F*(4*F+1)*(4*F+2)/24,N[5]=5*F*(5*F+1)*(5*F+2)*(5*F+3)/120,j=e(N,W),(j-H)*T<0&&(j=1-j)),T<0?(L=0,y=H):(L=H,y=1),(j<L||j>y)&&(j=(L+y)/2),S=u(-C,F),j=l(S,j,L,y,32,100),j}return Lu=I,Lu}var we={exports:{}},qe={exports:{}},Nu,u5;function Mg(){if(u5)return Nu;u5=1;var e=1e3,r=e*60,n=r*60,t=n*24,i=t*365.25;Nu=function(l,f){f=f||{};var v=typeof l;if(v==="string"&&l.length>0)return a(l);if(v==="number"&&isNaN(l)===!1)return f.long?s(l):o(l);throw new Error("val is not a non-empty string or a valid number. val="+JSON.stringify(l))};function a(l){if(l=String(l),!(l.length>100)){var f=/^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(l);if(f){var v=parseFloat(f[1]),d=(f[2]||"ms").toLowerCase();switch(d){case"years":case"year":case"yrs":case"yr":case"y":return v*i;case"days":case"day":case"d":return v*t;case"hours":case"hour":case"hrs":case"hr":case"h":return v*n;case"minutes":case"minute":case"mins":case"min":case"m":return v*r;case"seconds":case"second":case"secs":case"sec":case"s":return v*e;case"milliseconds":case"millisecond":case"msecs":case"msec":case"ms":return v;default:return}}}}function o(l){return l>=t?Math.round(l/t)+"d":l>=n?Math.round(l/n)+"h":l>=r?Math.round(l/r)+"m":l>=e?Math.round(l/e)+"s":l+"ms"}function s(l){return u(l,t,"day")||u(l,n,"hour")||u(l,r,"minute")||u(l,e,"second")||l+" ms"}function u(l,f,v){if(!(l<f))return l<f*1.5?Math.floor(l/f)+" "+v:Math.ceil(l/f)+" "+v+"s"}return Nu}var l5;function Lg(){return l5||(l5=1,(function(e,r){r=e.exports=i.debug=i.default=i,r.coerce=u,r.disable=o,r.enable=a,r.enabled=s,r.humanize=Mg(),r.names=[],r.skips=[],r.formatters={};var n;function t(l){var f=0,v;for(v in l)f=(f<<5)-f+l.charCodeAt(v),f|=0;return r.colors[Math.abs(f)%r.colors.length]}function i(l){function f(){if(f.enabled){var v=f,d=+new Date,p=d-(n||d);v.diff=p,v.prev=n,v.curr=d,n=d;for(var m=new Array(arguments.length),h=0;h<m.length;h++)m[h]=arguments[h];m[0]=r.coerce(m[0]),typeof m[0]!="string"&&m.unshift("%O");var c=0;m[0]=m[0].replace(/%([a-zA-Z%])/g,function(q,R){if(q==="%%")return q;c++;var w=r.formatters[R];if(typeof w=="function"){var b=m[c];q=w.call(v,b),m.splice(c,1),c--}return q}),r.formatArgs.call(v,m);var _=f.log||r.log||console.log.bind(console);_.apply(v,m)}}return f.namespace=l,f.enabled=r.enabled(l),f.useColors=r.useColors(),f.color=t(l),typeof r.init=="function"&&r.init(f),f}function a(l){r.save(l),r.names=[],r.skips=[];for(var f=(typeof l=="string"?l:"").split(/[\s,]+/),v=f.length,d=0;d<v;d++)f[d]&&(l=f[d].replace(/\*/g,".*?"),l[0]==="-"?r.skips.push(new RegExp("^"+l.substr(1)+"$")):r.names.push(new RegExp("^"+l+"$")))}function o(){r.enable("")}function s(l){var f,v;for(f=0,v=r.skips.length;f<v;f++)if(r.skips[f].test(l))return!1;for(f=0,v=r.names.length;f<v;f++)if(r.names[f].test(l))return!0;return!1}function u(l){return l instanceof Error?l.stack||l.message:l}})(qe,qe.exports)),qe.exports}var f5;function D8(){return f5||(f5=1,(function(e,r){var n={};r=e.exports=Lg(),r.log=a,r.formatArgs=i,r.save=o,r.load=s,r.useColors=t,r.storage=typeof chrome<"u"&&typeof chrome.storage<"u"?chrome.storage.local:u(),r.colors=["lightseagreen","forestgreen","goldenrod","dodgerblue","darkorchid","crimson"];function t(){return typeof window<"u"&&window.process&&window.process.type==="renderer"?!0:typeof document<"u"&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<"u"&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)&&parseInt(RegExp.$1,10)>=31||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)}r.formatters.j=function(l){try{return JSON.stringify(l)}catch(f){return"[UnexpectedJSONParseError]: "+f.message}};function i(l){var f=this.useColors;if(l[0]=(f?"%c":"")+this.namespace+(f?" %c":" ")+l[0]+(f?"%c ":" ")+"+"+r.humanize(this.diff),!!f){var v="color: "+this.color;l.splice(1,0,v,"color: inherit");var d=0,p=0;l[0].replace(/%[a-zA-Z%]/g,function(m){m!=="%%"&&(d++,m==="%c"&&(p=d))}),l.splice(p,0,v)}}function a(){return typeof console=="object"&&console.log&&Function.prototype.apply.call(console.log,console,arguments)}function o(l){try{l==null?r.storage.removeItem("debug"):r.storage.debug=l}catch{}}function s(){var l;try{l=r.storage.debug}catch{}return!l&&typeof process<"u"&&"env"in process&&(l=n.DEBUG),l}r.enable(s());function u(){try{return window.localStorage}catch{}}})(we,we.exports)),we.exports}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Iu,v5;function je(){if(v5)return Iu;v5=1;var e=34028234663852886e22;return Iu=e,Iu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Eu,c5;function Ng(){if(c5)return Eu;c5=1;var e=D8(),r=A8(),n=J(),t=ir(),i=rr(),a=je(),o=e("gammaincinv:higher_newton");function s(u,l,f,v,d,p,m,h){var c,_,q,R,w,b,E,N,A,I,M,g,$,y;y=u,M=1,g=1,b=l*l,_=u;do{if(y=u,E=y*y,f===0){if(c=(1-l)*i(y)+y+p,c>i(a))return o("Warning: overflow problems in one or more steps of the computation. The initial approximation to the root is returned."),_;$=t(c)}else $=-m*y;h?(N=r(y,l,!0,!1),q=-$*(N-v)):(A=r(y,l,!0,!0),q=$*(A-d)),$=q,v>1e-120||g>1?(R=.5*(y-l+1)/y,w=(2*E-4*y*l+4*y+2*b-3*l+1)/E,w/=6,u=y+$*(1+$*(R+$*w))):u=y+$,M=n(y/u-1),g+=1,y=u,y<0&&(y=_,g=100)}while(M>2e-14&&g<35);return(M>2e-14||g>99)&&o("Warning: the number of iterations in the Newton method reached the upper limit N=35. The last value obtained for the root is given as output."),I=y||0,I}return Eu=s,Eu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Au,d5;function Ig(){if(d5)return Au;d5=1;function e(r){return r===0?0:0+r*(1+r*(1+r*(1.5+r*(2.6666666666666665+r*(5.208333333333333+r*10.8)))))}return Au=e,Au}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Su,h5;function Eg(){if(h5)return Su;h5=1;function e(r){return r===0?1:1+r*(1+r*(.3333333333333333+r*(.027777777777777776+r*(-.003703703703703704+r*(.0002314814814814815+r*5878894767783657e-20)))))}return Su=e,Su}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Pu,m5;function C8(){if(m5)return Pu;m5=1;var e=J(),r=ir(),n=rr(),t=Or(),i=Ig(),a=Eg(),o=1e-8,s=.08333333333333333,u=.008333333333333333,l=[1,0,0,0,0,0];function f(v){var d,p,m,h,c,_,q,R,w;if(w=v*v*.5,v===0?c=0:v<-1?(R=r(-1-w),c=i(R)):v<1?(R=v,c=a(R)):(R=11+w,_=n(R),c=R+_,R=1/R,d=_*_,p=d*_,m=p*_,h=m*_,l[1]=(2-_)*.5,l[2]=(-9*_+6+2*d)/6,l[3]=-(3*p+36*_-22*d-12)*s,l[4]=(60+350*d-300*_-125*p+12*m)/60,l[5]=-(-120-274*m+900*_-1700*d+1125*p+20*h)*u,c+=_*R*t(l,R)),R=1,v>-3.5&&v<-.03||v>.03&&v<40){R=1,q=c;do c=q*(w+n(q))/(q-1),R=e(q/c-1),q=c;while(R>o)}return c}return Pu=f,Pu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Tu,p5;function Ag(){if(p5)return Tu;p5=1;var e=[1.9963790515900766,-.0017971032528832887,13129285796384672e-21,-2340875228178749e-22,72291210671127e-22,-3280997607821e-22,19875070901e-21,-1509214183e-21,1375340084e-22,-145728923e-22,17532367e-22,-2351465e-22,346551e-22,-55471e-22,9548e-22,-1748e-22,332e-22,-58e-22];function r(n,t){var i,a,o,s,u;a=0,o=0,i=t+t,u=n;do s=o,o=a,a=i*o-s+e[u],u-=1;while(u>=0);return(a-s)/2}return Tu=r,Tu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ku,_5;function Sg(){if(_5)return ku;_5=1;function e(r){return r===0?.025721014990011306:.025721014990011306+r*(.08247596616699963+r*(-.0025328157302663564+r*(.0006099292666946337+r*(-.00033543297638406+r*.000250505279903))))}return ku=e,ku}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Fu,g5;function Pg(){if(g5)return Fu;g5=1;function e(r){return r===0?.08333333333333333:.08333333333333333+r*(-.002777777777777778+r*(.0007936507936507937+r*-.0005952380952380953))}return Fu=e,Fu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ou,$5;function Tg(){if($5)return Ou;$5=1;var e=ie(),r=rr(),n=T8(),t=Ve(),i=je(),a=Ag(),o=Sg(),s=Pg(),u=.30865217988013566;function l(f){var v;return f<t?i:f<1?e(f+1)-(f+.5)*r(f)+f-n:f<2?e(f)-(f-.5)*r(f)+f-n:f<3?e(f-1)-(f-.5)*r(f)+f-n+r(f-1):f<12?(v=18/(f*f)-1,a(17,v)/(12*f)):(v=1/(f*f),f<1e3?o(v)/(u+v)/f:s(v)/f)}return Ou=l,Ou}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Du,w5;function kg(){if(w5)return Du;w5=1;var e=ir(),r=Nr(),n=rr(),t=je(),i=Ge(),a=Tg();function o(s){return s>=3?e(a(s)):s>0?r(s)/(e(-s+(s-.5)*n(s))*i):t}return Du=o,Du}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Cu,q5;function Fg(){if(q5)return Cu;q5=1;function e(r){var n,t,i;return r===0?-.3333333333438:(r<0?n=-r:n=r,n<=1?(t=-.3333333333438+r*(-.2070740359969+r*(-.05041806657154+r*(-.004923635739372+r*-4293658292782e-17))),i=1+r*(.7045554412463+r*(.2118190062224+r*(.03048648397436+r*.001605037988091)))):(r=1/r,t=-4293658292782e-17+r*(-.004923635739372+r*(-.05041806657154+r*(-.2070740359969+r*-.3333333333438))),i=.001605037988091+r*(.03048648397436+r*(.2118190062224+r*(.7045554412463+r*1)))),t/i)}return Cu=e,Cu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Bu,b5;function Og(){if(b5)return Bu;b5=1;var e=J(),r=rr(),n=C8(),t=Fg();function i(a){var o;return e(a)<1?t(a):(o=n(a),r(a/(o-1))/a)}return Bu=i,Bu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Hu,R5;function Dg(){if(R5)return Hu;R5=1;function e(r){var n,t,i;return r===0?-.0172847633523:(r<0?n=-r:n=r,n<=1?(t=-.0172847633523+r*(-.0159372646475+r*(-.00464910887221+r*(-.00060683488776+r*-614830384279e-17))),i=1+r*(.764050615669+r*(.297143406325+r*(.0579490176079+r*.00574558524851)))):(r=1/r,t=-614830384279e-17+r*(-.00060683488776+r*(-.00464910887221+r*(-.0159372646475+r*-.0172847633523))),i=.00574558524851+r*(.0579490176079+r*(.297143406325+r*(.764050615669+r*1)))),t/i)}return Hu=e,Hu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Gu,y5;function Cg(){if(y5)return Gu;y5=1;function e(r){var n,t,i;return r===0?-.0172839517431:(r<0?n=-r:n=r,n<=1?(t=-.0172839517431+r*(-.0146362417966+r*(-.00357406772616+r*(-.000391032032692+r*249634036069e-17))),i=1+r*(.690560400696+r*(.249962384741+r*(.0443843438769+r*.00424073217211)))):(r=1/r,t=249634036069e-17+r*(-.000391032032692+r*(-.00357406772616+r*(-.0146362417966+r*-.0172839517431))),i=.00424073217211+r*(.0443843438769+r*(.249962384741+r*(.690560400696+r*1)))),t/i)}return Gu=e,Gu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Uu,M5;function Bg(){if(M5)return Uu;M5=1;function e(r){var n,t,i;return r===0?.99994466948:(r<0?n=-r:n=r,n<=1?(t=.99994466948+r*(104.649839762+r*(857.204033806+r*(731.901559577+r*45.5174411671))),i=1+r*(104.526456943+r*(823.313447808+r*(3119.93802124+r*3970.03311219)))):(r=1/r,t=45.5174411671+r*(731.901559577+r*(857.204033806+r*(104.649839762+r*.99994466948))),i=3970.03311219+r*(3119.93802124+r*(823.313447808+r*(104.526456943+r*1)))),t/i)}return Uu=e,Uu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Wu,L5;function Hg(){if(L5)return Wu;L5=1;var e=rr(),r=Dg(),n=Cg(),t=Bg();function i(a){var o,s;return a<-5?(s=a*a,o=e(-a),(12-s-6*(o*o))/(12*s*a)):a<-2?r(a):a<2?n(a):a<1e3?(s=1/a,t(a)/(-12*a)):-1/(12*a)}return Wu=i,Wu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Xu,N5;function Gg(){if(N5)return Xu;N5=1;function e(r){var n,t,i;return r===0?.0495346498136:(r<0?n=-r:n=r,n<=1?(t=.0495346498136+r*(.0299521337141+r*(.00688296911516+r*(.000512634846317+r*-201411722031e-16))),i=1+r*(.759803615283+r*(.261547111595+r*(.0464854522477+r*.00403751193496)))):(r=1/r,t=-201411722031e-16+r*(.000512634846317+r*(.00688296911516+r*(.0299521337141+r*.0495346498136))),i=.00403751193496+r*(.0464854522477+r*(.261547111595+r*(.759803615283+r*1)))),t/i)}return Xu=e,Xu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ku,I5;function Ug(){if(I5)return Ku;I5=1;function e(r){var n,t,i;return r===0?.00452313583942:(r<0?n=-r:n=r,n<=1?(t=.00452313583942+r*(.00120744920113+r*(-789724156582e-16+r*(-504476066942e-16+r*-535770949796e-17))),i=1+r*(.912203410349+r*(.405368773071+r*(.0901638932349+r*.00948935714996)))):(r=1/r,t=-535770949796e-17+r*(-504476066942e-16+r*(-789724156582e-16+r*(.00120744920113+r*.00452313583942))),i=.00948935714996+r*(.0901638932349+r*(.405368773071+r*(.912203410349+r*1)))),t/i)}return Ku=e,Ku}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Vu,E5;function Wg(){if(E5)return Vu;E5=1;function e(r){var n,t,i;return r===0?.00439937562904:(r<0?n=-r:n=r,n<=1?(t=.00439937562904+r*(.000487225670639+r*(-.000128470657374+r*(529110969589e-17+r*15716677175e-17))),i=1+r*(.794435257415+r*(.333094721709+r*(.0703527806143+r*.00806110846078)))):(r=1/r,t=15716677175e-17+r*(529110969589e-17+r*(-.000128470657374+r*(.000487225670639+r*.00439937562904))),i=.00806110846078+r*(.0703527806143+r*(.333094721709+r*(.794435257415+r*1)))),t/i)}return Vu=e,Vu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Yu,A5;function Xg(){if(A5)return Yu;A5=1;function e(r){var n,t,i;return r===0?-.0011481191232:(r<0?n=-r:n=r,n<=1?(t=-.0011481191232+r*(-.112850923276+r*(1.51623048511+r*(-.218472031183+r*.0730002451555))),i=1+r*(14.2482206905+r*(69.7360396285+r*(218.938950816+r*277.067027185)))):(r=1/r,t=.0730002451555+r*(-.218472031183+r*(1.51623048511+r*(-.112850923276+r*-.0011481191232))),i=277.067027185+r*(218.938950816+r*(69.7360396285+r*(14.2482206905+r*1)))),t/i)}return Yu=e,Yu}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var ju,S5;function Kg(){if(S5)return ju;S5=1;function e(r){var n,t,i;return r===0?-.000145727889667:(r<0?n=-r:n=r,n<=1?(t=-.000145727889667+r*(-.290806748131+r*(-13.308504545+r*(199.722374056+r*-11.4311378756))),i=1+r*(139.612587808+r*(2189.01116348+r*(7115.24019009+r*45574.6081453)))):(r=1/r,t=-11.4311378756+r*(199.722374056+r*(-13.308504545+r*(-.290806748131+r*-.000145727889667))),i=45574.6081453+r*(7115.24019009+r*(2189.01116348+r*(139.612587808+r*1)))),t/i)}return ju=e,ju}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Qu,P5;function Vg(){if(P5)return Qu;P5=1;var e=rr(),r=Gg(),n=Ug(),t=Wg(),i=Xg(),a=Kg();function o(s){var u,l;return s<-8?(u=s*s,l=e(-s)/s,(-30+s*l*(6*u*l*l-12+u))/(12*s*u*u)):s<-4?r(s)/(s*s):s<-2?n(s):s<2?t(s):s<10?(u=1/s,i(u)/(s*s)):s<100?(u=1/s,a(u)/(s*s)):-e(s)/(12*s*s*s)}return Qu=o,Qu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Ju,T5;function Yg(){if(T5)return Ju;T5=1;var e=D8(),r=Or(),n=ie(),t=ge(),i=Nr(),a=Z(),o=J(),s=ir(),u=kr(),l=ar(),f=rr(),v=Ge(),d=je(),p=Xe(),m=Ng(),h=C8(),c=kg(),_=Og(),q=Hg(),R=Vg(),w=e("gammaincinv:compute"),b=.5,E=.3333333333333333,N=.25,A=.2,I=.16666666666666666,M=.08333333333333333,g=.041666666666666664,$=[0,0,0,0,0];function y(L,F,S){var O,T,k,P,K,D,U,V,Q,C,H,B,or,er,W,j,sr,nr,Xr,$r,z,Ir,cr,Pr,oe,G,x,Je,Cl,Bl,Ze,ze,xe,rn,Hl,dr,ur,en,hr,Er,Rr,nn,tn,an;if(F<b?(P=!0,K=F,nn=-1):(P=!1,K=S,nn=1),hr=0,o(L-1)<1e-4&&(Er=0,P?F<.001?(ze=F*F,Je=ze*F,Ze=Je*F,$r=Ze*F,Xr=$r*F,z=F+ze*b+Je*E+Ze*N+$r*A+Xr*I):z=-f(1-F):z=-f(S),L===1?(hr=2,rn=z):(k=n(L),hr=1)),S<1e-30&&L<b&&(Er=0,z=-f(S*i(L))+(L-1)*f(-f(S*i(L))),hr=1,k=n(L)),L>1&&L<500&&F<1e-80){for(Er=0,D=1/L,O=1/(L+1),z=(n(L+1)+f(F))*D,z=s(z),er=z,en=0;en<10;en++)z=er*s(z*D)*l(1-z*O,D);hr=1,k=n(L)}if(U=1/L*(f(F)+n(L+1)),U<f(A*(1+L))&&hr===0&&(Rr=s(U),Er=0,Ir=L*L,xe=Ir*L,Cl=xe*L,W=L+1,H=W*W,C=W*H,Q=H*H,j=L+2,V=j*j,sr=L+3,$[0]=1,$[1]=1/W,$[2]=b*(3*L+5)/(H*j),$[3]=E*(31+8*Ir+33*L)/(C*j*sr),$[4]=g*(2888+1179*xe+125*Cl+3971*Ir+5661*L)/(Q*V*sr*(L+4)),z=Rr*r($,Rr),k=n(L),hr=1),L<10&&hr===0&&(B=a(L)/(c(L)*v),or=u(.02,B),S<or&&(Er=0,dr=1-L,G=dr*dr,x=G*dr,nr=a(-2/L*f(S/B)),z=L*h(nr),ur=f(z),z>5?(cr=ur*ur,Pr=cr*ur,oe=Pr*ur,Rr=1/z,$[0]=ur-1,$[1]=(3*dr-2*dr*ur+cr-2*ur+2)*b,$[2]=(24*dr*ur-11*G-24*dr-6*cr+12*ur-12-9*dr*cr+6*G*ur+2*Pr)*I,$[3]=(-12*x*ur+8.04*dr*cr-114*G*ur+(72+36*cr)+(3*oe-72*ur+162)*(dr-168*dr*ur)-(12*Pr+25*x)-(22*dr*Pr+36*G*cr+120*G))*M,$[4]=0,z=z-ur+dr*Rr*r($,Rr)):(Rr=1/z,cr=ur*ur,Hl=ur-1,tn=ur-dr*Rr*Hl,tn<z&&(z-=tn)),k=n(L),hr=1)),o(K-b)<1e-5&&hr===0&&(Er=0,D=1/L,z=L-E+(.019753086419753086+.007211444248481286*D)*D,k=n(L),hr=1),L<1&&hr===0&&(Er=0,P?z=s(1/L*(f(K)+n(L+1))):z=s(1/L*(f(1-K)+n(L+1))),k=n(L),hr=1),hr===0)if(Er=1,D=1/L,Rr=t(2*K),nr=nn*Rr/a(L*b),Rr<d)nr+=(_(nr)+(q(nr)+R(nr)*D)*D)*D,z=L*h(nr),an=nr,Bl=-a(L/p)*s(-b*L*an*an)/c(L),T=1/Bl;else return w("Warning: Overflow problems in one or more steps of the computation."),NaN;return hr<2&&(rn=m(z,L,Er,F,S,k,T,P)),rn}return Ju=y,Ju}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var Zu,k5;function jg(){if(k5)return Zu;k5=1;var e=X(),r=Ve(),n=tr(),t=Yg();function i(a,o,s){return e(a)||e(o)?NaN:o<r?NaN:a>1||a<0?NaN:s===!0?a===0?n:a===1?0:t(o,1-a,a):a===0?0:a===1?n:t(o,a,1-a)}return Zu=i,Zu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var zu,F5;function Qg(){if(F5)return zu;F5=1;var e=jg();return zu=e,zu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var xu,O5;function Jg(){if(O5)return xu;O5=1;var e=5e-324;return xu=e,xu}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var r1,D5;function Zg(){if(D5)return r1;D5=1;var e=Qg(),r=rr(),n=Z(),t=Jg(),i=F8(),a=O8();function o(s,u,l,f){var v,d,p,m,h,c,_,q,R,w,b,E,N,A,I,M,g,$,y,L,F,S,O,T,k,P,K,D,U,V;return l<f?h=e(l,u,!0):h=e(f,u,!1),h/=s,A=u/s,D=n(1+A),$=D*D,y=$*D,L=$*$,F=y*$,S=y*y,O=L*y,T=L*L,k=F*L,_=F*F,K=h-A,I=K*K,M=I*K,g=I*I,P=D+1,q=P*P,R=P*q,w=q*q,b=(D+2)*(D-1)/(3*D),b+=(y+9*$+21*D+5)*K/(36*$*P),b-=(L-13*y+69*$+167*D+46)*I/(1620*q*y),b-=(7*F+21*L+70*y+26*$-93*D-31)*M/(6480*R*L),b-=(75*S+202*F+188*L-888*y-1345*$+118*D+138)*g/(272160*w*F),E=(28*L+131*y+402*$+581*D+208)*(D-1)/(1620*P*y),E-=(35*S-154*F-623*L-1636*y-3983*$-3514*D-925)*K/(12960*q*L),E-=(2132*O+7915*S+16821*F+35066*L+87490*y+141183*$+95993*D+21640)*I/(816480*F*R),E-=(11053*T+53308*O+117010*S+163924*F+116188*L-258428*y-677042*$-481940*D-105497)*M/(14696640*w*S),N=-((3592*O+8375*S-1323*F-29198*L-89578*y-154413*$-116063*D-29632)*(D-1))/(816480*F*q),N-=(442043*k+2054169*T+3803094*O+3470754*S+2141568*F-2393568*L-19904934*y-34714674*$-23128299*D-5253353)*K/(146966400*S*R),N-=(116932*_+819281*k+2378172*T+4341330*O+6806004*S+10622748*F+18739500*L+30651894*y+30869976*$+15431867*D+2919016)*I/(146966400*w*O),c=h+b/s+E/(s*s)+N/(s*s*s),c<=0&&(c=t),U=c-A*r(c)+(1+A)*r(1+A)-A,v=1/(1+A),p=c<A?v:0,m=c<A?1:v,V=(p+m)/2,d=i(U,A),a(d,V,p,m,32,100)}return r1=o,r1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/tools/roots.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var e1,C5;function zg(){if(C5)return e1;C5=1;var e=J(),r=re(),n=Ye(),t=Ur(),i=Wr();function a(o,s,u,l,f,v){var d,p,m,h,c,_,q,R,w,b,E,N,A,I,M,g;I=0,p=!1,_=s,c=r(1,1-f),w=t(1e7*s,1e7),q=0,m=w,h=w,R=v;do{if(q=I,h=m,m=w,A=o(_),I=A[0],M=A[1],g=A[2],R-=1,I===0)break;if(M===0?(q===0&&(_===u?s=l:s=u,q=o(s),w=s-_),n(q)*n(I)<0?w<0?w=(_-u)/2:w=(_-l)/2:w<0?w=(_-l)/2:w=(_-u)/2):g===0?w=I/M:(b=2*I,N=2*M-I*(g/M),e(N)<1&&e(b)>=e(N)*i?w=I/M:w=b/N,w*M/I<0&&(w=I/M,e(w)>2*e(s)&&(w=(w<0?-1:1)*2*e(s)))),d=e(w/h),d>.8&&d<2&&(w=w>0?(_-u)/2:(_-l)/2,e(w)>_&&(w=n(w)*_),h=w*3),s=_,_-=w,_<u){if(e(u)<1&&e(_)>1&&i/e(_)<e(u)?E=1e3:E=_/u,e(E)<1&&(E=1/E),!p&&E>0&&E<3)w=.99*(s-u),_=s-w,p=!0;else if(w=(s-u)/2,_=s-w,_===u||_===l)break}else if(_>l){if(e(l)<1&&e(_)>1&&i/e(_)<e(l)?E=1e3:E=_/l,e(E)<1&&(E=1/E),!p&&E>0&&E<3)w=.99*(s-l),_=s-w,p=!0;else if(w=(s-l)/2,_=s-w,_===u||_===l)break}w>0?l=s:u=s}while(R&&e(_*c)<e(w));return _}return e1=a,e1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
*
* ```text
* Copyright John Maddock 2006.
* Copyright Paul A. Bristow 2007.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var n1,B5;function xg(){if(B5)return n1;B5=1;var e=P8().assign,r=J(),n=Wr(),t=Gr();function i(a,o,s,u){return l;function l(f){var v,d,p,m,h;return h=1-f,v=[0,0],e(f,a,o,!0,u,v,1,0),m=v[0]-s,d=v[1],u&&(d=-d),h===0&&(h=t*64),f===0&&(f=t*64),p=d*(-(h*a)+(o-2)*f+1),r(p)<h*f*n&&(p/=h*f),u&&(p=-p),d===0&&(d=(u?-1:1)*t*64),[m,d,p]}}return n1=i,n1}var t1,H5;function r$(){if(H5)return t1;H5=1;var e=Or(),r=_e(),n=ee(),t=qr(),i=wl(),a=He(),o=Z(),s=J(),u=ir(),l=ar(),f=he(),v=Ur(),d=kr(),p=rr(),m=Gr(),h=Rl(),c=Lr(),_=ug(),q=lg(),R=yg(),w=Zg(),b=zg(),E=xg(),N=32,A=1e3,I=[0,0,0,0,0];function M(g,$,y,L){var F,S,O,T,k,P,K,D,U,V,Q,C,H,B,or,er,W,j,sr,nr,Xr,$r,z,Ir,cr,Pr,oe,G,x;if(S=!1,L===0)return[1,0];if(y===0)return[0,1];if(g===1){if($===1)return[y,1-y];C=$,$=g,g=C,C=L,L=y,y=C,S=!0}if(G=0,T=0,P=1,g===.5){if($===.5)return G=f(y*h),G*=G,x=f(L*h),x*=x,[G,x];$>.5&&(C=$,$=g,g=C,C=L,L=y,y=C,S=!S)}if($===.5&&g>=.5&&y!==1)Xr={},G=_(g,y,Xr),x=Xr.value;else{if($===1)return y<L?g>1?(G=l(y,1/g),x=-n(p(y)/g)):(G=l(y,1/g),x=1-G):(G=u(t(-L)/g),x=-n(t(-L)/g)),S&&(C=x,x=G,G=C),[G,x];if(g+$>5)y>.5&&(C=$,$=g,g=C,C=L,L=y,y=C,S=!S),U=d(g,$),D=v(g,$),o(U)>D-U&&U>5?(G=q(g,$,y),x=1-G):(cr=g+$,k=i(o(g/cr)),O=U/cr,O>=.2&&O<=.8&&cr>=10?(Q=l(y,1/g),Q<.0025&&g+$<200?G=Q*l(g*a(g,$),1/g):G=R(y,cr,k),x=1-G):(g<$&&(C=$,$=g,g=C,C=L,L=y,y=C,S=!S),V=0,$<2&&(V=a(g,$)),V===0?x=1:(x=l($*L*V,1/$),G=1-x)),x>1e-5&&(G=w(g,$,y,L),x=1-G));else if(g<1&&$<1){if(nr=(1-g)/(2-g-$),er=r(nr,g,$)-y,s(er)/y<c*3)return S?[1-nr,nr]:[nr,1-nr];er<0&&(C=$,$=g,g=C,C=L,L=y,y=C,S=!S,nr=1-nr),sr=l(g*y*a(g,$),1/g),G=sr/(1+sr),x=1/(1+sr),G>nr&&(G=nr),P=nr}else g>1&&$>1?(nr=(g-1)/(g+$-2),H=($-1)/(g+$-2),j=r(nr,g,$)-y,j<0&&(C=$,$=g,g=C,C=L,L=y,y=C,C=H,H=nr,nr=C,S=!S),W=p(y*g*a(g,$))/g,G=u(W),x=G<.9?1-G:-n(W),$<g&&G<.2&&(B=g-1,or=$-1,$r=g*g,z=g*$r,Ir=$*$,I[0]=0,I[1]=1,I[2]=or/B,B*=B,I[3]=or*(3*g*$+5*$+$r-g-4)/(2*(g+2)*B),B*=g+1,I[4]=or*(33*g*Ir+31*Ir+8*$r*Ir-30*g*$-47*$+11*$r*$+6*z*$+18+4*g-z+$r*$r-10*$r),I[4]/=3*(g+3)*(g+2)*B,G=e(I,G)),G>nr&&(G=nr),P=nr):($<g&&(C=$,$=g,g=C,C=L,L=y,y=C,S=!S),l(y,1/g)<.5?(G=l(y*g*a(g,$),1/g),G===0&&(G=m),x=1-G):(x=l(1-l(y,$*a(g,$)),1/$),x===0&&(x=m),G=1-x))}return G>.5&&(C=$,$=g,g=C,C=L,L=y,y=C,C=x,x=G,G=C,S=!S,Pr=1-P,oe=1-T,T=Pr,P=oe),T===0&&(S?(T=c,G<T&&(G=T)):T=m,G<T&&(G=T)),F=N,G<1e-50&&(g<1||$<1)&&(F*=3,F/=2),K=E(g,$,y<L?y:L,y>=L),G=b(K,G,T,P,F,A),G===T&&(G=0),S?[1-G,G]:[G,1-G]}return t1=M,t1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var i1,G5;function Il(){if(G5)return i1;G5=1;var e=r$();return i1=e,i1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var a1,U5;function e$(){if(U5)return a1;U5=1;var e=X(),r=Il();function n(t,i,a,o){return e(t)||e(i)||e(a)?NaN:i<=0||a<=0?NaN:t<0||t>1?NaN:o?r(i,a,1-t,t)[0]:r(i,a,t,1-t)[0]}return a1=n,a1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var o1,W5;function B8(){if(W5)return o1;W5=1;var e=e$();return o1=e,o1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var s1,X5;function n$(){if(X5)return s1;X5=1;var e=B8(),r=X();function n(t,i,a){return r(t)||r(i)||r(a)||i<=0||a<=0||t<0||t>1?NaN:e(t,i,a)}return s1=n,s1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var u1,K5;function t$(){if(K5)return u1;K5=1;var e=br(),r=B8(),n=X();function t(i,a){if(n(i)||n(a)||i<=0||a<=0)return e(NaN);return o;function o(s){return n(s)||s<0||s>1?NaN:r(s,i,a)}}return u1=t,u1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var l1,V5;function i$(){if(V5)return l1;V5=1;var e=vr(),r=n$(),n=t$();return e(r,"factory",n),l1=r,l1}var a$=i$(),o$=Mr(a$);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var f1,Y5;function s$(){if(Y5)return f1;Y5=1;var e=We(),r=Z(),n=X();function t(i,a,o){var s,u;return n(i)||n(a)||n(o)||o<0?NaN:o===0?i<a?0:1:(s=o*r(2),u=i-a,.5*e(-u/s))}return f1=t,f1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var v1,j5;function u$(){if(j5)return v1;j5=1;var e=X();function r(n,t){return e(n)||e(t)?NaN:n<t?0:1}return v1=r,v1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var c1,Q5;function l$(){if(Q5)return c1;Q5=1;var e=br(),r=X();function n(t){if(r(t))return e(NaN);return i;function i(a){return r(a)?NaN:a<t?0:1}}return c1=n,c1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var d1,J5;function f$(){if(J5)return d1;J5=1;var e=vr(),r=u$(),n=l$();return e(r,"factory",n),d1=r,d1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var h1,Z5;function v$(){if(Z5)return h1;Z5=1;var e=br(),r=f$().factory,n=X(),t=Z(),i=We();function a(o,s){var u;if(n(o)||n(s)||s<0)return e(NaN);if(s===0)return r(o);return u=s*t(2),l;function l(f){var v;return n(f)?NaN:(v=f-o,.5*i(-v/u))}}return h1=a,h1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var m1,z5;function c$(){if(z5)return m1;z5=1;var e=vr(),r=s$(),n=v$();return e(r,"factory",n),m1=r,m1}var d$=c$(),El=Mr(d$);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var p1,x5;function h$(){if(x5)return p1;x5=1;var e=ir(),r=ar(),n=Z(),t=Xe(),i=tr(),a=X();function o(s,u,l){var f,v,d;return a(s)||a(u)||a(l)||l<0?NaN:l===0?s===u?i:0:(f=r(l,2),v=1/n(f*t),d=-1/(2*f),v*e(d*r(s-u,2)))}return p1=o,p1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var _1,r7;function m$(){if(r7)return _1;r7=1;var e=tr(),r=X();function n(t,i){return r(t)||r(i)?NaN:t===i?e:0}return _1=n,_1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var g1,e7;function p$(){if(e7)return g1;e7=1;var e=br(),r=tr(),n=X();function t(i){if(n(i))return e(NaN);return a;function a(o){return n(o)?NaN:o===i?r:0}}return g1=t,g1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var $1,n7;function _$(){if(n7)return $1;n7=1;var e=vr(),r=m$(),n=p$();return e(r,"factory",n),$1=r,$1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var w1,t7;function g$(){if(t7)return w1;t7=1;var e=br(),r=_$().factory,n=X(),t=Z(),i=ir(),a=ar(),o=Xe();function s(u,l){var f,v,d;if(n(u)||n(l)||l<0)return e(NaN);if(l===0)return r(u);return f=a(l,2),v=1/t(f*o),d=-1/(2*f),p;function p(m){return n(m)?NaN:v*i(d*a(m-u,2))}}return w1=s,w1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var q1,i7;function $$(){if(i7)return q1;i7=1;var e=vr(),r=h$(),n=g$();return e(r,"factory",n),q1=r,q1}var w$=$$(),Al=Mr(w$);/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var b1,a7;function q$(){if(a7)return b1;a7=1;function e(r){var n,t,i;return r===0?-.0005087819496582806:(r<0?n=-r:n=r,n<=1?(t=-.0005087819496582806+r*(-.008368748197417368+r*(.03348066254097446+r*(-.012692614766297404+r*(-.03656379714117627+r*(.02198786811111689+r*(.008226878746769157+r*(-.005387729650712429+r*(0+r*0)))))))),i=1+r*(-.9700050433032906+r*(-1.5657455823417585+r*(1.5622155839842302+r*(.662328840472003+r*(-.7122890234154284+r*(-.05273963823400997+r*(.07952836873415717+r*(-.0023339375937419+r*.0008862163904564247))))))))):(r=1/r,t=0+r*(0+r*(-.005387729650712429+r*(.008226878746769157+r*(.02198786811111689+r*(-.03656379714117627+r*(-.012692614766297404+r*(.03348066254097446+r*(-.008368748197417368+r*-.0005087819496582806)))))))),i=.0008862163904564247+r*(-.0023339375937419+r*(.07952836873415717+r*(-.05273963823400997+r*(-.7122890234154284+r*(.662328840472003+r*(1.5622155839842302+r*(-1.5657455823417585+r*(-.9700050433032906+r*1))))))))),t/i)}return b1=e,b1}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var R1,o7;function b$(){if(o7)return R1;o7=1;function e(r){var n,t,i;return r===0?-.20243350835593876:(r<0?n=-r:n=r,n<=1?(t=-.20243350835593876+r*(.10526468069939171+r*(8.3705032834312+r*(17.644729840837403+r*(-18.851064805871424+r*(-44.6382324441787+r*(17.445385985570866+r*(21.12946554483405+r*-3.6719225470772936))))))),i=1+r*(6.242641248542475+r*(3.971343795334387+r*(-28.66081804998+r*(-20.14326346804852+r*(48.560921310873994+r*(10.826866735546016+r*(-22.643693341313973+r*1.7211476576120028)))))))):(r=1/r,t=-3.6719225470772936+r*(21.12946554483405+r*(17.445385985570866+r*(-44.6382324441787+r*(-18.851064805871424+r*(17.644729840837403+r*(8.3705032834312+r*(.10526468069939171+r*-.20243350835593876))))))),i=1.7211476576120028+r*(-22.643693341313973+r*(10.826866735546016+r*(48.560921310873994+r*(-20.14326346804852+r*(-28.66081804998+r*(3.971343795334387+r*(6.242641248542475+r*1)))))))),t/i)}return R1=e,R1}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var y1,s7;function R$(){if(s7)return y1;s7=1;function e(r){var n,t,i;return r===0?-.1311027816799519:(r<0?n=-r:n=r,n<=1?(t=-.1311027816799519+r*(-.16379404719331705+r*(.11703015634199525+r*(.38707973897260434+r*(.3377855389120359+r*(.14286953440815717+r*(.029015791000532906+r*(.0021455899538880526+r*(-6794655751811263e-22+r*(28522533178221704e-24+r*-681149956853777e-24))))))))),i=1+r*(3.4662540724256723+r*(5.381683457070069+r*(4.778465929458438+r*(2.5930192162362027+r*(.848854343457902+r*(.15226433829533179+r*(.011059242293464892+r*(0+r*(0+r*0)))))))))):(r=1/r,t=-681149956853777e-24+r*(28522533178221704e-24+r*(-6794655751811263e-22+r*(.0021455899538880526+r*(.029015791000532906+r*(.14286953440815717+r*(.3377855389120359+r*(.38707973897260434+r*(.11703015634199525+r*(-.16379404719331705+r*-.1311027816799519))))))))),i=0+r*(0+r*(0+r*(.011059242293464892+r*(.15226433829533179+r*(.848854343457902+r*(2.5930192162362027+r*(4.778465929458438+r*(5.381683457070069+r*(3.4662540724256723+r*1)))))))))),t/i)}return y1=e,y1}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var M1,u7;function y$(){if(u7)return M1;u7=1;function e(r){var n,t,i;return r===0?-.0350353787183178:(r<0?n=-r:n=r,n<=1?(t=-.0350353787183178+r*(-.0022242652921344794+r*(.018557330651423107+r*(.009508047013259196+r*(.0018712349281955923+r*(.00015754461742496055+r*(460469890584318e-20+r*(-2304047769118826e-25+r*26633922742578204e-28))))))),i=1+r*(1.3653349817554064+r*(.7620591645536234+r*(.22009110576413124+r*(.03415891436709477+r*(.00263861676657016+r*(7646752923027944e-20+r*(0+r*0)))))))):(r=1/r,t=26633922742578204e-28+r*(-2304047769118826e-25+r*(460469890584318e-20+r*(.00015754461742496055+r*(.0018712349281955923+r*(.009508047013259196+r*(.018557330651423107+r*(-.0022242652921344794+r*-.0350353787183178))))))),i=0+r*(0+r*(7646752923027944e-20+r*(.00263861676657016+r*(.03415891436709477+r*(.22009110576413124+r*(.7620591645536234+r*(1.3653349817554064+r*1)))))))),t/i)}return M1=e,M1}/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var L1,l7;function M$(){if(l7)return L1;l7=1;function e(r){var n,t,i;return r===0?-.016743100507663373:(r<0?n=-r:n=r,n<=1?(t=-.016743100507663373+r*(-.0011295143874558028+r*(.001056288621524929+r*(.00020938631748758808+r*(14962478375834237e-21+r*(44969678992770644e-23+r*(4625961635228786e-24+r*(-2811287356288318e-29+r*9905570997331033e-32))))))),i=1+r*(.5914293448864175+r*(.1381518657490833+r*(.016074608709367652+r*(.0009640118070051656+r*(27533547476472603e-21+r*(282243172016108e-21+r*(0+r*0)))))))):(r=1/r,t=9905570997331033e-32+r*(-2811287356288318e-29+r*(4625961635228786e-24+r*(44969678992770644e-23+r*(14962478375834237e-21+r*(.00020938631748758808+r*(.001056288621524929+r*(-.0011295143874558028+r*-.016743100507663373))))))),i=0+r*(0+r*(282243172016108e-21+r*(27533547476472603e-21+r*(.0009640118070051656+r*(.016074608709367652+r*(.1381518657490833+r*(.5914293448864175+r*1)))))))),t/i)}return L1=e,L1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
*
* ## Notice
*
* The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_48_0/boost/math/special_functions/detail/erf_inv.hpp}. This implementation follows the original, but has been modified for JavaScript.
*
* ```text
* (C) Copyright John Maddock 2006.
*
* Use, modification and distribution are subject to the
* Boost Software License, Version 1.0. (See accompanying file
* LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
* ```
*/var N1,f7;function L$(){if(f7)return N1;f7=1;var e=X(),r=Z(),n=rr(),t=tr(),i=fr(),a=q$(),o=b$(),s=R$(),u=y$(),l=M$(),f=.08913147449493408,v=2.249481201171875,d=.807220458984375,p=.9399557113647461,m=.9836282730102539;function h(c){var _,q,R,w,b,E;return e(c)?NaN:c===1?t:c===-1?i:c===0?c:c>1||c<-1?NaN:(c<0?(_=-1,q=-c):(_=1,q=c),w=1-q,q<=.5?(b=q*(q+10),E=a(q),_*(b*f+b*E)):w>=.25?(b=r(-2*n(w)),w-=.25,E=o(w),_*(b/(v+E))):(w=r(-n(w)),w<3?(R=w-1.125,E=s(R),_*(d*w+E*w)):w<6?(R=w-3,E=u(R),_*(p*w+E*w)):(R=w-6,E=l(R),_*(m*w+E*w))))}return N1=h,N1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var I1,v7;function H8(){if(v7)return I1;v7=1;var e=L$();return I1=e,I1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var E1,c7;function N$(){if(c7)return E1;c7=1;var e=H8(),r=X(),n=Z();function t(i,a,o){var s,u;return r(a)||r(o)||r(i)||o<0||i<0||i>1?NaN:o===0?a:(s=a,u=o*n(2),s+u*e(2*i-1))}return E1=t,E1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var A1,d7;function I$(){if(d7)return A1;d7=1;var e=X();function r(n,t){return e(n)||n<0||n>1?NaN:t}return A1=r,A1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var S1,h7;function E$(){if(h7)return S1;h7=1;var e=br(),r=X();function n(t){if(r(t))return e(NaN);return i;function i(a){return r(a)||a<0||a>1?NaN:t}}return S1=n,S1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var P1,m7;function A$(){if(m7)return P1;m7=1;var e=vr(),r=I$(),n=E$();return e(r,"factory",n),P1=r,P1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var T1,p7;function S$(){if(p7)return T1;p7=1;var e=br(),r=A$().factory,n=H8(),t=X(),i=Z();function a(o,s){var u,l;if(t(o)||t(s)||s<0)return e(NaN);return s===0&&r(o),u=o,l=s*i(2),f;function f(v){return t(v)||v<0||v>1?NaN:u+l*n(2*v-1)}}return T1=a,T1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var k1,_7;function P$(){if(_7)return k1;_7=1;var e=vr(),r=N$(),n=S$();return e(r,"factory",n),k1=r,k1}var T$=P$(),k$=Mr(T$);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var F1,g7;function F$(){if(g7)return F1;g7=1;var e=_e(),r=X(),n=ar();function t(i,a){var o,s,u;return r(i)||r(a)||a<=0?NaN:i===0?.5:(o=n(i,2),a>2*o?(u=o/(a+o),s=e(u,.5,a/2,!0,!0)/2):(u=a/(a+o),s=e(u,a/2,.5,!0,!1)/2),i>0?1-s:s)}return F1=t,F1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var O1,$7;function O$(){if($7)return O1;$7=1;var e=br(),r=_e(),n=X(),t=ar();function i(a){if(n(a)||a<=0)return e(NaN);return o;function o(s){var u,l,f;return n(s)?NaN:s===0?.5:(u=t(s,2),a>2*u?(f=u/(a+u),l=r(f,.5,a/2,!0,!0)/2):(f=a/(a+u),l=r(f,a/2,.5,!0,!1)/2),s>0?1-l:l)}}return O1=i,O1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var D1,w7;function D$(){if(w7)return D1;w7=1;var e=vr(),r=F$(),n=O$();return e(r,"factory",n),D1=r,D1}var C$=D$(),Sl=Mr(C$);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var C1,q7;function B$(){if(q7)return C1;q7=1;var e=X(),r=He(),n=Z(),t=ar();function i(a,o){var s;return e(a)||e(o)||o<=0?NaN:(s=n(o)*r(o/2,.5),t(o/(o+t(a,2)),(1+o)/2)/s)}return C1=i,C1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var B1,b7;function H$(){if(b7)return B1;b7=1;var e=br(),r=X(),n=He(),t=Z(),i=ar();function a(o){var s,u;if(r(o)||o<=0)return e(NaN);return u=t(o)*n(o/2,.5),s=(1+o)/2,l;function l(f){return r(f)?NaN:i(o/(o+i(f,2)),s)/u}}return B1=a,B1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var H1,R7;function G$(){if(R7)return H1;R7=1;var e=vr(),r=B$(),n=H$();return e(r,"factory",n),H1=r,H1}var U$=G$(),Qe=Mr(U$);/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var G1,y7;function W$(){if(y7)return G1;y7=1;var e=Il(),r=X(),n=Ye(),t=Z();function i(a,o){var s,u;return r(o)||r(a)||o<=0||a<0||a>1?NaN:(s=a>.5?1-a:a,u=e(o/2,.5,2*s,1-2*s),n(a-.5)*t(o*u[1]/u[0]))}return G1=i,G1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var U1,M7;function X$(){if(M7)return U1;M7=1;var e=br(),r=Il(),n=X(),t=Ye(),i=Z();function a(o){if(n(o)||o<=0)return e(NaN);return s;function s(u){var l,f;return n(u)||u<0||u>1?NaN:(l=u>.5?1-u:u,f=r(o/2,.5,2*l,1-2*l),t(u-.5)*i(o*f[1]/f[0]))}}return U1=a,U1}/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var W1,L7;function K$(){if(L7)return W1;L7=1;var e=vr(),r=W$(),n=X$();return e(r,"factory",n),W1=r,W1}var V$=K$(),Y$=Mr(V$);const be=.02,j$=1e-6,Q$=6,N7=5e-5;function J$(){const e=[],r=10**(1/Q$);for(let u=0;;u++){const l=j$*r**u;if(e.push(l),l*(r-1)>=be)break;if(l>=.25)throw new Error("hermite inverse-CDF table: the tail spacing never reaches the middle spacing below u = 0.25")}const n=e[e.length-1],t=be/2,i=[],a=Math.round(1/be)-1;for(let u=1;u<=a;u++){const l=u*be;l>n+t&&l<1-n-t&&i.push(l)}const o=e.map(u=>1-u).reverse(),s=Float64Array.from([...e,...i,...o]);for(let u=1;u<s.length;u++)if(!(s[u]>s[u-1]))throw new Error("hermite inverse-CDF table: u nodes are not strictly increasing");return s}const pr=J$(),G8=pr[0],U8=pr[pr.length-1];function W8(e){return e>=G8&&e<=U8}function Z$(e){const r=pr.length,n=new Float64Array(r),t=new Float64Array(r);let i=-1/0;for(let o=0;o<r;o++){const s=pr[o],u=e.quantile(s);if(Number.isNaN(u))throw new Error(`hermite inverse-CDF table: the quantile at node ${o} (u = ${s}) is NaN`);if(!Number.isFinite(u))return{kind:"refused",reason:`node ${o} (u = ${s}) has quantile ${u}`};const l=e.quantileSlope(u);if(Number.isNaN(l))throw new Error(`hermite inverse-CDF table: the quantile slope at node ${o} (u = ${s}) is NaN`);if(l<0)throw new Error(`hermite inverse-CDF table: the quantile slope at node ${o} (u = ${s}) is negative (${l})`);if(!Number.isFinite(l))return{kind:"refused",reason:`node ${o} (u = ${s}) has quantile slope ${l}`};i=Math.max(i,u),n[o]=i,t[o]=l}for(let o=0;o<r-1;o++){const s=(n[o+1]-n[o])/(pr[o+1]-pr[o]);if(s===0){if(t[o]!==0||t[o+1]!==0)return{kind:"refused",reason:`interval ${o} is flat but its end slopes are not both 0`};continue}const u=t[o]/s,l=t[o+1]/s,f=u*u+l*l;if(f>9)return{kind:"refused",reason:`interval ${o} would not be monotone (a² + b² = ${f.toPrecision(3)} > 9)`}}const a={values:n,slopes:t};for(let o=0;o<r-1;o++){const s=(pr[o]+pr[o+1])/2,u=Math.abs(e.cdf(X8(a,s))-s);if(Number.isNaN(u))throw new Error(`hermite inverse-CDF table: the CDF at the midpoint of interval ${o} is NaN`);if(u>N7)return{kind:"refused",reason:`the midpoint of interval ${o} (u = ${s.toPrecision(3)}) is off by ${u.toExponential(1)} in probability (at most ${N7} allowed)`}}return{kind:"built",table:a}}function X8(e,r){if(!W8(r))throw new Error(`hermite inverse-CDF table: u = ${r} is outside the extreme nodes [${G8}, ${U8}]`);let n=0,t=pr.length-1;for(;n<t-1;){const v=n+t>>1;pr[v]<=r?n=v:t=v}const i=pr[n+1]-pr[n],a=(r-pr[n])/i,o=a*a,s=o*a,u=e.values[n],l=e.values[n+1],f=(2*s-3*o+1)*u+(s-2*o+a)*i*e.slopes[n]+(-2*s+3*o)*l+(s-o)*i*e.slopes[n+1];return Math.min(Math.max(f,u),l)}const I7=1e-9,lr={IDENTITY:"identity",EXP:"exp",LOGISTIC:"logistic"};function z$(e){const[r,n,t]=e;return r<t?r<=n&&n<=t?null:`requires lo <= peak <= hi, got lo=${r}, peak=${n}, hi=${t}`:`requires lo < hi, got lo=${r}, hi=${t}`}function x$(e){const[r,n]=e;return r<n?null:`requires lo < hi, got lo=${r}, hi=${n}`}function rw(e){const[r,n]=e;return r>0&&n>0?null:`requires a > 0 and b > 0, got a=${r}, b=${n}`}function X1(e){const r=e[1];return r>0?null:`requires sigma > 0, got sigma=${r}`}function ew(e){const[r,n]=e;return 0<r&&r<n?null:`requires 0 < lo < hi, got lo=${r}, hi=${n}`}function ul(e){const[,r,n]=e;return r<=0?`requires sigma > 0, got sigma=${r}`:n<=0?`requires df > 0, got df=${n}`:null}function E7(e,r){const n=r-e;return{cdf:t=>t<=e?0:t>=r?1:(t-e)/n,ppf:t=>e+t*n,pdf:t=>t>=e&&t<=r?1/n:0}}function nw(e,r,n){const t=n-e,i=(r-e)/t;return{cdf:a=>a<=e?0:a>=n?1:a<=r?(a-e)*(a-e)/(t*(r-e)):1-(n-a)*(n-a)/(t*(n-r)),ppf:a=>a<i?e+Math.sqrt(a*t*(r-e)):n-Math.sqrt((1-a)*t*(n-r)),pdf:a=>a<e||a>n?0:a===r?2/t:a<r?2*(a-e)/(t*(r-e)):2*(n-a)/(t*(n-r))}}function K1(e,r){return{cdf:n=>El(n,e,r),ppf:n=>k$(n,e,r),pdf:n=>Al(n,e,r)}}function Fe(e,r,n){return{cdf:t=>Sl((t-e)/r,n),ppf:t=>e+r*Y$(t,n),pdf:t=>Qe((t-e)/r,n)/r}}function tw(e,r){return{cdf:n=>sl(n,e,r),ppf:n=>o$(n,e,r),pdf:n=>H_(n,e,r)}}const K8=1e-10,V8=20,iw=1e-300,aw=24,ow=[-.906179845938664,-.5384693101056831,0,.5384693101056831,.906179845938664],sw=[.2369268850561891,.4786286704993665,.5688888888888889,.4786286704993665,.2369268850561891],uw=60,lw=.001;function Yr(e,r,n,t,i){return(r-e)/6*(n+4*t+i)}function ll(e,r,n,t,i,a,o,s){const u=(r+n)/2,l=(r+u)/2,f=(u+n)/2,v=e(l),d=e(f),p=Yr(r,u,t,v,i),m=Yr(u,n,i,d,a),h=p+m,c=K8*Math.max(Math.abs(h),iw);return s>=V8||Math.abs(h-o)<=15*c?h+(h-o)/15:ll(e,r,u,t,v,i,p,s+1)+ll(e,u,n,i,d,a,m,s+1)}function fw(e,r,n){if(!(n>r))return 0;const t=(r+n)/2,i=e(r),a=e(t),o=e(n);return ll(e,r,n,i,a,o,Yr(r,n,i,a,o),0)}function vw(e){const r=[0];for(let n=e;n>=1;n--)r.push(.5*2**-n);for(let n=0;n<=e;n++)r.push(1-.5*2**-n);return r.push(1),r}const Y8=vw(aw);function cw(e){return Q8(e,Y8)}function j8(e,r){let n=0;for(let t=0;t<r.length-1;t++){const i=r[t],a=r[t+1],o=(a-i)/2,s=(i+a)/2;let u=0;ow.forEach((l,f)=>{u+=sw[f]*e(s+o*l)}),n+=o*u}return n}function Q8(e,r){let n=0;for(let t=0;t<r.length-1;t++)n+=fw(e,r[t],r[t+1]);return n}function dw(e,r,n,t){const i=[r];for(let a=t;a>=1;a--){const o=n*2**-a;o>r&&i.push(o)}return i.push(n),Q8(e,i)}function hw(e,r,n){const t=jr(e,r),i=jr(e,n)-t;return i>0?i*cw(a=>Math.min(Math.max(e.ppf(t+a*i),r),n)):0}function mw(e){return j8(r=>Math.log(Math.min(Math.max(e(r),Number.MIN_VALUE),Number.MAX_VALUE)),Y8)}function A7(e,r,n,t){return t>n?e*(t**3-n**3)/3+r*(t**2-n**2)/2:0}function fl(e,r,n){const[t,i]=e,a=Math.max(t,r),o=Math.min(i,n);return o>a?(o*o-a*a)/(2*(i-t)):0}function S7(e,r,n){const[t,i,a]=e,o=a-t,s=i-t,u=a-i;let l=0;if(s>0){const f=2/(o*s);l+=A7(f,-t*f,Math.max(t,r),Math.min(i,n))}if(u>0){const f=2/(o*u);l+=A7(-f,a*f,Math.max(i,r),Math.min(a,n))}return l}function P7(e,r,n){const[t,i]=e,a=Math.min(Math.max(r,0),1),o=Math.min(Math.max(n,0),1);return o>a?t/(t+i)*(sl(o,t+1,i)-sl(a,t+1,i)):0}function T7(e){return Number.isFinite(e)?Al(e,0,1):0}function ve(e){return e===-1/0?0:e===1/0?1:El(e,0,1)}function Re(e,r,n){const[t,i]=e,a=(r-t)/i,o=(n-t)/i;return t*(ve(o)-ve(a))-i*(T7(o)-T7(a))}function pw(e,r,n){const[t,i]=e,a=o=>Number.isFinite(o)?(o-t)/i-i:o;return Math.exp(t+i*i/2)*(ve(a(n))-ve(a(r)))}function _w(e,r,n){const[t,i]=e;return fl([Math.log(t),Math.log(i)],r,n)}function gw(e,r,n){const[t,i]=e,a=Math.log(t),o=Math.log(i),s=Math.max(a,r),u=Math.min(o,n);return u>s?(Math.exp(u)-Math.exp(s))/(o-a):0}function V1(e,r){return-(r+e*e)*Qe(e,r)/(r-1)}function $w(e,r,n){if(!Number.isFinite(e)||!Number.isFinite(r)){if(n<=1)return!Number.isFinite(e)&&!Number.isFinite(r)?NaN:Number.isFinite(e)?1/0:-1/0;const t=i=>Number.isFinite(i)?V1(i,n):0;return t(r)-t(e)}return Math.abs(n-1)<lw?hw(Fe(0,1,n),e,r):V1(r,n)-V1(e,n)}function Se(e,r,n){const[t,i,a]=e,o=(r-t)/i,s=(n-t)/i,u=l=>l===-1/0?0:l===1/0?1:Sl(l,a);return t*(u(s)-u(o))+i*$w(o,s,a)}function J8(e,r,n){const[t,i,a]=e;if(n===1/0)return 1/0;const o=Qe(0,a)/i,s=l=>{const f=(l-t)/i;return o*(1+f*f/a)**(-(a+1)/2)},u=r===-1/0?0:Math.exp(r-n);return Math.exp(n)*dw(l=>l<=0?0:s(n+Math.log(l)),u,1,uw)}const ye=40,ww=64,qw=[.5,1,2,4,8,16,32];function Z8(e){return 1/(1+Math.exp(-e))}function vl(e,r,n,t,i,a,o,s,u){const l=(r+n)/2,f=(r+l)/2,v=(l+n)/2,d=e(f),p=e(v),m=Yr(r,l,t,d,i),h=Yr(l,n,i,p,a),c=m+h;return u>=V8||Math.abs(c-o)<=15*s?c+(c-o)/15:vl(e,r,l,t,d,i,m,s/2,u+1)+vl(e,l,n,i,p,a,h,s/2,u+1)}function bw(e,r,n,t){if(!(n>r))return 0;const i=(r+n)/2,a=e(r),o=e(i),s=e(n);return vl(e,r,n,a,o,s,Yr(r,n,a,o,s),t,0)}function z8(e,r,n,t,i,a,o){if(!(o>a))return 0;const s=b=>b===-1/0?0:b===1/0?1:r(b),u=Math.min(o,-ye),l=u>a?n(a,u):0,f=Math.max(a,ye),v=o>f?s(o)-s(f):0,d=Math.max(a,-ye),p=Math.min(o,ye);if(!(p>d))return l+v;const m=new Set,h=b=>{b>d&&b<p&&m.add(b)};h(0);for(const b of qw)h(-b),h(b);h(t);for(let b=0;b<ww;b++){const E=i*2**(b-1);if(!(E<p-d))break;h(t-E),h(t+E)}const c=[d,...[...m].sort((b,E)=>b-E),p],_=b=>Z8(b)*e(b),q=l+v+j8(_,c);if(!(q>0))return l+v;const R=K8*q/(c.length-1);let w=0;for(let b=0;b<c.length-1;b++)w+=bw(_,c[b],c[b+1],R);return l+w+v}const Rw=-30;function yw(e){if(e===-1/0)return-1/0;if(e>Rw)return Math.log(ve(e));const r=1/(e*e);let n=1,t=1;for(let i=1;i<=8;i++)t*=-(2*i-1)*r,n+=t;return-e*e/2-Math.log(-e)-.5*Math.log(2*Math.PI)+Math.log(n)}function Mw(e,r,n,t){const i=e+r*r/2,a=o=>o===-1/0?0:Math.exp(i+yw((o-e)/r-r));return a(t)-a(n)}function Lw(e,r,n){const[t,i]=e;return z8(a=>Al(a,t,i),a=>El(a,t,i),(a,o)=>Mw(t,i,a,o),t,i,r,n)}function Nw(e,r,n){const[t,i,a]=e,o=Qe(0,a)/i;return z8(s=>{const u=(s-t)/i;return o*(1+u*u/a)**(-(a+1)/2)},s=>Sl((s-t)/i,a),(s,u)=>J8(e,s,u),t,i,r,n)}const Pe=100,Br={tri:{signature:"tri(lo, peak, hi)",note:"triangular, mode at peak; lo <= peak <= hi, lo < hi",nParams:3,check:z$,build:e=>({latent:nw(e[0],e[1],e[2]),latentTransform:lr.IDENTITY}),partialFirstMoment:S7,partialLatentFirstMoment:S7,sampleTableMinimumPlannedDraws:null},uniform:{signature:"uniform(lo, hi)",note:"uniform; lo < hi",nParams:2,check:x$,build:e=>({latent:E7(e[0],e[1]),latentTransform:lr.IDENTITY}),partialFirstMoment:fl,partialLatentFirstMoment:fl,sampleTableMinimumPlannedDraws:null},beta:{signature:"beta(a, b)",note:"Beta on [0, 1]; a, b > 0",nParams:2,check:rw,build:e=>({latent:tw(e[0],e[1]),latentTransform:lr.IDENTITY}),partialFirstMoment:P7,partialLatentFirstMoment:P7,sampleTableMinimumPlannedDraws:Pe},normal:{signature:"normal(mu, sigma)",note:"normal; sigma > 0",nParams:2,check:X1,build:e=>({latent:K1(e[0],e[1]),latentTransform:lr.IDENTITY}),partialFirstMoment:Re,partialLatentFirstMoment:Re,sampleTableMinimumPlannedDraws:null},lognormal:{signature:"lognormal(mu, sigma)",note:"log-normal; mu/sigma are mean/sd of log(X); sigma > 0",nParams:2,check:X1,build:e=>({latent:K1(e[0],e[1]),latentTransform:lr.EXP}),partialFirstMoment:pw,partialLatentFirstMoment:Re,sampleTableMinimumPlannedDraws:null},loguniform:{signature:"loguniform(lo, hi)",note:"uniform in log space; 0 < lo < hi",nParams:2,check:ew,build:e=>({latent:E7(Math.log(e[0]),Math.log(e[1])),latentTransform:lr.EXP}),partialFirstMoment:gw,partialLatentFirstMoment:_w,sampleTableMinimumPlannedDraws:null},logitnormal:{signature:"logitnormal(mu, sigma)",note:"logit-normal on (0, 1); mu/sigma are mean/sd of ln(X/(1-X)), the natural-log odds; sigma > 0",nParams:2,check:X1,build:e=>({latent:K1(e[0],e[1]),latentTransform:lr.LOGISTIC}),partialFirstMoment:Lw,partialLatentFirstMoment:Re,sampleTableMinimumPlannedDraws:null},t:{signature:"t(mu, sigma, df)",note:"location-scale Student-t; sigma is the scale, not the standard deviation; sigma > 0, df > 0",nParams:3,check:ul,build:e=>({latent:Fe(e[0],e[1],e[2]),latentTransform:lr.IDENTITY}),partialFirstMoment:Se,partialLatentFirstMoment:Se,sampleTableMinimumPlannedDraws:Pe},logt:{signature:"logt(mu, sigma, df)",note:"exp of location-scale Student-t; mu/sigma are the location/scale of log(X), so sigma is not its standard deviation; sigma > 0, df > 0",nParams:3,check:ul,build:e=>({latent:Fe(e[0],e[1],e[2]),latentTransform:lr.EXP}),partialFirstMoment:J8,partialLatentFirstMoment:Se,sampleTableMinimumPlannedDraws:Pe}},x8={logitt:{signature:"logitt(mu, sigma, df)",note:"logistic of location-scale Student-t, on (0, 1); mu/sigma are the location/scale of ln(X/(1-X)), the natural-log odds, so sigma is not its standard deviation; sigma > 0, df > 0",nParams:3,check:ul,build:e=>({latent:Fe(e[0],e[1],e[2]),latentTransform:lr.LOGISTIC}),partialFirstMoment:Nw,partialLatentFirstMoment:Se,sampleTableMinimumPlannedDraws:Pe}},Iw=["normal","lognormal","logitnormal","t","logt"],Ew=["t","logt"];function Aw(e){const[r,n]=e;return r<n?null:`requires lo < hi in the truncation window, got lo=${r}, hi=${n}`}const r9="0 < lo < hi < 1";function Sw(e){const[r,n]=e;return 0<r&&r<n&&n<1?null:`requires ${r9} in the truncation window, got lo=${r}, hi=${n}`}function e9(e,r,n=Aw,t=null){const i=r.signature.split("(",2)[1].slice(0,-1);return{signature:`${e}-trunc(${i}, lo, hi)`,note:`${r.note}; explicitly truncated to [lo, hi]${t===null?"":`, ${t}`}`,nParams:r.nParams+2,check:a=>r.check(a.slice(0,r.nParams))??n(a.slice(r.nParams)),build:a=>r.build(a),partialFirstMoment:r.partialFirstMoment,partialLatentFirstMoment:r.partialLatentFirstMoment,sampleTableMinimumPlannedDraws:r.sampleTableMinimumPlannedDraws,hasTruncWindow:!0,windowOnlyNote:`${r.note}${t===null?"":`; ${t}`}`}}for(const e of Iw)Br[`${e}-trunc`]=e9(e,Br[e]);for(const[e,r]of Object.entries(x8)){if(e in Br)throw new Error(`a trunc-only family must not also be a bare family: ${e}`);Br[`${e}-trunc`]=e9(e,r,Sw,r9)}[...Ew,...Object.keys(x8)].map(e=>`${e}-trunc`);function jr(e,r){return r===-1/0?0:r===1/0?1:e.cdf(r)}class Pl{constructor(r,n,t,i,a,o,s,u,l,f){Y(this,"plannedSampleDrawCount",0);Y(this,"sampleTableState");this.spec=r,this.latent=n,this.latentTransform=t,this.cdfLo=i,this.mass=a,this.xLo=o,this.xHi=s,this.yLo=u,this.yHi=l,this.sampleTableMinimumPlannedDraws=f,this.sampleTableState=f===null?{kind:"neverTabulated"}:{kind:"awaitingPlannedDraws",plannedDrawCount:0,minimumPlannedDrawCount:f}}latentQuantile(r){return this.latent.ppf(this.cdfLo+r*this.mass)}windowClampedX(r){const n=this.latentTransform===lr.EXP?Math.exp(r):this.latentTransform===lr.LOGISTIC?Z8(r):r;return Math.min(Math.max(n,this.xLo),this.xHi)}inverseCdf(r){return this.windowClampedX(this.latentQuantile(r))}sampleInverseCdf(r){const n=this.sampleTableState;return n.kind==="built"&&W8(r)?this.windowClampedX(X8(n.table,r)):this.inverseCdf(r)}get sampleTableStatus(){return this.sampleTableState}planSampleDraws(r){if(!(Number.isFinite(r)&&r>=0))throw new Error(`${JSON.stringify(this.spec.text)}: planned draw count must be finite and non-negative, got ${r}`);const n=this.sampleTableMinimumPlannedDraws;if(!(n===null||this.sampleTableState.kind!=="awaitingPlannedDraws")){if(this.plannedSampleDrawCount+=r,this.plannedSampleDrawCount<n){this.sampleTableState={kind:"awaitingPlannedDraws",plannedDrawCount:this.plannedSampleDrawCount,minimumPlannedDrawCount:n};return}this.sampleTableState=Z$(this.sampleTableSource())}}sampleTableSource(){return{quantile:r=>Math.min(Math.max(this.latentQuantile(r),this.yLo),this.yHi),quantileSlope:r=>this.mass/this.latent.pdf(r),cdf:r=>(jr(this.latent,r)-this.cdfLo)/this.mass}}cdf(r){if(r<=this.xLo)return 0;if(r>=this.xHi)return 1;let n=r;if(this.latentTransform===lr.EXP){if(r<=0)return 0;n=Math.log(r)}else if(this.latentTransform===lr.LOGISTIC){if(r<=0)return 0;if(r>=1)return 1;n=cl(r)}return(jr(this.latent,n)-this.cdfLo)/this.mass}mean(){const r=Br[this.spec.family];if(r===void 0)throw new Error(`unknown distribution family ${JSON.stringify(this.spec.family)}`);const t=r.partialFirstMoment(this.spec.params,this.yLo,this.yHi)/this.mass;return this.latentTransform===lr.LOGISTIC?Math.min(Math.max(t,Math.max(this.xLo,0)),Math.min(this.xHi,1)):Number.isFinite(t)?t:null}logMean(){const r=Br[this.spec.family];if(r===void 0)throw new Error(`unknown distribution family ${JSON.stringify(this.spec.family)}`);if(this.latentTransform===lr.EXP){const n=r.partialLatentFirstMoment(this.spec.params,this.yLo,this.yHi)/this.mass;return Number.isNaN(n)?null:n}if(this.spec.family==="beta"&&this.xLo<=0&&this.xHi>=1){const[n,t]=this.spec.params;return N2(n)-N2(n+t)}return this.cdf(0)>0?null:mw(n=>this.inverseCdf(n))}pdf(r){return r<this.xLo||r>this.xHi?0:this.latentTransform===lr.EXP?r<=0?0:this.latent.pdf(Math.log(r))/r/this.mass:this.latentTransform===lr.LOGISTIC?r<=0||r>=1?0:this.latent.pdf(cl(r))/(r*(1-r))/this.mass:this.latent.pdf(r)/this.mass}}function Pw(e,r,n){const t=Br[e.family];if(t===void 0)throw new Error(`unknown distribution family ${JSON.stringify(e.family)}`);const{latent:i,latentTransform:a}=t.build(e.params);let o=r===null?-1/0:r,s=n===null?1/0:n;e.truncWindow!==null&&(o=Math.max(o,e.truncWindow[0]),s=Math.min(s,e.truncWindow[1]));const u=k7(o,a),l=k7(s,a),f=jr(i,u),d=jr(i,l)-f;if(d<I7){let p=`the variable's range [${r}, ${n}]`;throw e.truncWindow!==null&&(p+=` ∩ the spec's truncation window [${e.truncWindow[0]}, ${e.truncWindow[1]}]`),new Error(`family spec ${JSON.stringify(e.text)}: essentially no probability mass in ${p} (mass ${d.toExponential(2)} < ${I7})`)}return new Pl(e,i,a,f,d,o,s,u,l,t.sampleTableMinimumPlannedDraws)}function cl(e){return Math.log(e/(1-e))}function k7(e,r){return r===lr.EXP?e>0?Math.log(e):-1/0:r===lr.LOGISTIC?e<=0?-1/0:e>=1?1/0:cl(e):e}const Tw=8192,F7=new Dr(Tw);function n9(e,r,n){const t=JSON.stringify([e.text,r,n]);let i=F7.get(t);return i===void 0&&(i=Pw(e,r,n),F7.set(t,i)),i}const O7=200,Me=1e-10,Y1=.001,D7=1e-9,C7=10;function kw(e){return e instanceof Error?e.message:String(e)}function Fw(e,r){return`mixture spec component ${r} of ${e.components.length} (${e.components[r-1][1].text})`}function Ow(){const e=Math.round(1/Y1)-1,r=Math.round(Math.log10(Y1/D7)*C7),n=[];for(let o=0;o<r;o++)n.push(D7*10**(o/C7));const t=[];for(let o=1;o<=e;o++)t.push(o*Y1);const i=n.map(o=>1-o).reverse(),a=Float64Array.from([...n,...t,...i]);for(let o=1;o<a.length;o++)if(!(a[o]>a[o-1]))throw new Error("mixture-spec inverse-CDF table u nodes are not strictly increasing");return a}const j1=Ow();class t9{constructor(r,n,t){Y(this,"weights");Y(this,"supportLo");Y(this,"supportHi");Y(this,"tableXNodes",null);if(this.spec=r,this.components=t,n.length!==t.length)throw new Error(`${n.length} weights for ${t.length} components`);let i=0;for(const a of n)i+=a;this.weights=n.map(a=>a/i),this.supportLo=Math.min(...t.map(a=>a.inverseCdf(0))),this.supportHi=Math.max(...t.map(a=>a.inverseCdf(1)))}cdf(r){let n=0;return this.components.forEach((t,i)=>{n+=this.weights[i]*t.cdf(r)}),n}pdf(r){let n=0;return this.components.forEach((t,i)=>{n+=this.weights[i]*t.pdf(r)}),n}mean(){let r=0;for(const[n,t]of this.components.entries()){const i=t.mean();if(i===null)return null;r+=this.weights[n]*i}return r}logMean(){let r=0;for(const[n,t]of this.components.entries()){const i=t.logMean();if(i===null)return null;r+=this.weights[n]*i}return Number.isNaN(r)?null:r}inverseCdf(r){if(!(r>=0&&r<=1))throw new Error(`mixture spec ${JSON.stringify(this.spec.text)}: quantile level ${r} not in [0, 1]`);if(r===0)return this.supportLo;if(r===1)return this.supportHi;const n=this.components.map(o=>o.inverseCdf(r));let[t,i]=this.checkedBracket(r,Math.min(...n),Math.max(...n));for(let o=0;o<O7;o++){const s=t+(i-t)/2;if(!(s>t&&s<i))break;this.cdf(s)>=r?i=s:t=s}const a=t+(i-t)/2;if(a>t&&a<i&&!(t<=0&&i>=0))throw new Error(`mixture spec ${JSON.stringify(this.spec.text)}: quantile bisection did not reach float resolution in ${O7} steps at level ${r}`);return i}checkedBracket(r,n,t){const i=this.cdf(n)>r+Me,a=this.cdf(t)<r-Me,o=s=>new Error(`mixture spec ${JSON.stringify(this.spec.text)}: the components' inverse CDFs put the quantile bracket on the wrong side of level ${r}, and the support is unbounded on the ${s} side, where the bracket would be repaired`);if(i){if(!Number.isFinite(this.supportLo))throw o("lower");[n,t]=[this.supportLo,n]}if(a){if(!Number.isFinite(this.supportHi))throw o("upper");[n,t]=[t,this.supportHi]}if(this.cdf(n)>r+Me||this.cdf(t)<r-Me)throw new Error(`mixture spec ${JSON.stringify(this.spec.text)}: no quantile bracket contains level ${r}, even from the support ends`);return[n,t]}sampleInverseCdf(r){const n=j1,t=n.length-1;if(!(r>=n[0]&&r<=n[t]))return this.inverseCdf(r);const i=this.inverseCdfTableXNodes();if(r===n[t])return i[t];let a=0,o=t;for(;a<o-1;){const u=a+o>>1;n[u]<=r?a=u:o=u}return(i[a+1]-i[a])/(n[a+1]-n[a])*(r-n[a])+i[a]}inverseCdfTableXNodes(){if(this.tableXNodes===null){const r=new Float64Array(j1.length);let n=-1/0;j1.forEach((t,i)=>{n=Math.max(n,this.inverseCdf(t)),r[i]=n}),this.tableXNodes=r}return this.tableXNodes}}function Dw(e,r,n){const t=e.components.map(([,i],a)=>{try{return n9(i,r,n)}catch(o){throw new Error(`${Fw(e,a+1)}: ${kw(o)}`)}});return new t9(e,e.components.map(([i])=>i),t)}const Cw=2048,B7=new Dr(Cw);function Bw(e,r,n){const t=JSON.stringify([e.text,r,n]);let i=B7.get(t);return i===void 0&&(i=Dw(e,r,n),B7.set(t,i)),i}const H7=20,Hw=1e-9;function Oe(e){return e===null?"null":Array.isArray(e)?"array":typeof e}function dl(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Gw(e,r,n){const t=`lloads.latents[${r}]`;if(!dl(e))return`${t}: expected an object, got ${Oe(e)}`;for(const a of["name","description"]){const o=e[a];if(typeof o!="string"||o.trim()==="")return`${t}.${a}: expected a non-empty string, got ${JSON.stringify(o)}`}const i=e.loadings;if(!dl(i))return`${t}.loadings: expected an object, got ${Oe(i)}`;if(Object.keys(i).length===0)return`${t}.loadings: empty — name the subjective variables this latent applies to, with 0 for any you considered and declined`;for(const[a,o]of Object.entries(i)){if(!n.has(a))return`${t}.loadings: '${a}' is not one of the subjective variables this jprob samples (${[...n].sort().join(", ")}), so a loading on it would have no effect`;if(typeof o!="number")return`${t}.loadings['${a}']: expected a number, got ${JSON.stringify(o)}`;if(!Number.isFinite(o))return`${t}.loadings['${a}']: ${o} is not finite`;if(o<-1||o>1)return`${t}.loadings['${a}']: ${o} not in [-1, 1]`}return null}function Uw(e,r,n=[]){if(e==null)return null;if(!dl(e))return`lloads: expected an object, got ${Oe(e)}`;const t=Object.keys(e).filter(l=>l!=="latents").sort();if(t.length>0)return`lloads: unexpected key(s) ${JSON.stringify(t)}`;const i=e.latents;if(!Array.isArray(i))return`lloads.latents: expected a list, got ${Oe(i)}`;if(i.length>H7)return`lloads.latents: ${i.length} latents exceeds the cap of ${H7}`;const a=new Set(r);for(const[l,f]of i.entries()){const v=Gw(f,l,a);if(v!==null)return v}const o=new Map;for(const l of i)for(const[f,v]of Object.entries(l.loadings))o.set(f,(o.get(f)??0)+v**2);for(const[l,f]of[...o.entries()].sort((v,d)=>v[0]<d[0]?-1:1))if(f>1+Hw)return`lloads: loading budget exceeded for '${l}' — the sum of squared loadings across latents is ${G7(f)}, over the limit of 1 by ${G7(f-1)}; no residual variance is left for it`;const s=new Set(n),u=[...o.entries()].filter(([l,f])=>f>0&&s.has(l)).map(([l])=>l).sort();return u.length>0?`lloads: ${u.map(l=>`'${l}'`).join(", ")} ${u.length===1?"has":"have"} a point-mass distribution in this response, so a loading on it has no effect; remove the loading or give it a non-degenerate distribution`:null}function G7(e){return String(Number(e.toPrecision(6)))}function Ww(e,r,n=1){if(!(n>=0&&n<=1))throw new Error(`lloads dependence strength ${n} not in [0, 1]`);const t=Uw(e,r);if(t!==null)throw new Error(t);const i=(e==null?void 0:e.latents)??[],a=Math.sqrt(n),o=new Map(r.map((l,f)=>[l,f])),s=r.map(()=>i.map(()=>0));for(const[l,f]of i.entries())for(const[v,d]of Object.entries(f.loadings))s[o.get(v)][l]=d*a;const u=s.map(l=>Math.sqrt(Math.max(0,1-l.reduce((f,v)=>f+v*v,0))));return{loadingMatrix:s,residualSds:u}}function Q1(e){const r=.254829592,n=-.284496736,t=1.421413741,i=-1.453152027,a=1.061405429,o=.3275911,s=e<0?-1:1,u=Math.abs(e)/Math.SQRT2,l=1/(1+o*u),f=1-((((a*l+i)*l+t)*l+n)*l+r)*l*Math.exp(-u*u);return .5*(1+s*f)}function Le(e){const r=e(),n=e(),t=Math.sqrt(-2*Math.log(r)),i=2*Math.PI*n;return[t*Math.cos(i),t*Math.sin(i)]}const i9=1e-15;function Xw(e){return e.kind!=="pairs"}function Kw(e,r){const n=e.length;if(n<2)throw new Error(`buildFromXsHs: need at least 2 breakpoints, got ${n}`);let t=0;for(let o=0;o<n-1;o++)t+=(e[o+1]-e[o])*(r[o]+r[o+1])/2;if(t<=0)throw new Error("buildPieceLinear: distribution has zero or negative area");const i=new Float64Array(n);for(let o=0;o<n;o++)i[o]=r[o]/t;const a=new Float64Array(n);a[0]=0;for(let o=0;o<n-1;o++)a[o+1]=a[o]+(e[o+1]-e[o])*(i[o]+i[o+1])/2;return a[n-1]=1,{xs:new Float64Array(e),fs:i,Fs:a}}function a9(e){const{pairs:r}=e,n=r[0][0];if(r[r.length-1][0]-n<i9)return{xs:new Float64Array([n,n]),fs:new Float64Array([1,1]),Fs:new Float64Array([0,1])};const i=r.map(o=>o[0]),a=r.map(o=>o[1]);return Kw(i,a)}function Vw(e,r){if(!Xw(e))return a9(e);if(r===void 0)throw new Error(`sample spec ${JSON.stringify(e.spec.text)} needs the svar's declared range for implicit truncation, but no paramRange was provided (thread paramRanges through the caller)`);switch(e.kind){case"family":return n9(e.spec,r.lo,r.hi);case"mixtureSpec":return Bw(e.spec,r.lo,r.hi)}}function se(e,r){return r instanceof Pl||r instanceof t9?r.sampleInverseCdf(e):jw(e,r)}const Yw=1e-12;function jw(e,r){const{xs:n,fs:t,Fs:i}=r,a=n.length-1;if(a<=0||e<=0)return n[0];if(e>=1)return n[a];let o=0,s=a;for(;o<s-1;){const p=o+s>>1;i[p]<=e?o=p:s=p}const u=o,l=n[u+1]-n[u];if(l<i9)return n[u];const f=e-i[u],v=(t[u+1]-t[u])/l;let d;if(Math.abs(v)<Yw)d=f/t[u];else{const p=t[u]*t[u]+2*v*f;d=(-t[u]+Math.sqrt(Math.max(0,p)))/v}return n[u]+d}class Qw{constructor(r,n,t,i){Y(this,"allDistribs");Y(this,"perTrialWeights");Y(this,"nParams");Y(this,"perTrialLoadings");Y(this,"perTrialLatentCount");Y(this,"anyTrialHasLatentColumns");Y(this,"cumulativeWeights");Y(this,"totalWeight");const a=r.length;if(a===0)throw new Error("sampleCopulaMatrix: need at least one trial");const o=i.length;if(r.some(l=>l.length!==o))throw new Error(`sampleCopulaMatrix: trials disagree with params on parameter count (${o} params)`);if(n.length!==a)throw new Error(`sampleCopulaMatrix: ${n.length} per-trial lloads specs for ${a} trials`);if(this.perTrialLoadings=n.map(l=>Ww(l,i)),t.length!==a)throw new Error(`sampleCopulaMatrix: ${t.length} per-trial weights for ${a} trials`);const s=new Float64Array(a);let u=0;for(const[l,f]of t.entries()){if(!(f>0))throw new Error("sampleCopulaMatrix: every per-trial weight must be positive");u+=f,s[l]=u}this.allDistribs=r.map(l=>[...l]),this.perTrialWeights=[...t],this.nParams=o,this.perTrialLatentCount=this.perTrialLoadings.map(({loadingMatrix:l})=>{var f;return((f=l[0])==null?void 0:f.length)??0}),this.anyTrialHasLatentColumns=this.perTrialLatentCount.some(l=>l>0),this.cumulativeWeights=s,this.totalWeight=u}drawBlock(r,n){this.beginBlock(r);const{allDistribs:t,nParams:i,perTrialLoadings:a,perTrialLatentCount:o}=this,s=Array.from({length:i},()=>new Float64Array(r));for(let u=0;u<r;u++){const l=this.pickTrial(n),f=t[l],{loadingMatrix:v,residualSds:d}=a[l],p=o[l];if(p===0)for(let m=0;m<i;m++)s[m][u]=se(n(),f[m]);else{const m=[];for(let h=0;h<p;h++)m.push(Le(n)[0]);for(let h=0;h<i;h++){const c=Le(n)[0],_=v[h];let q=d[h]*c;for(let R=0;R<p;R++)q+=_[R]*m[R];s[h][u]=se(Q1(q),f[h])}}}return s}drawBlockPair(r,n){this.beginBlock(r);const{allDistribs:t,nParams:i,perTrialLoadings:a,perTrialLatentCount:o}=this,s=Array.from({length:i},()=>new Float64Array(r)),u=this.anyTrialHasLatentColumns?Array.from({length:i},()=>new Float64Array(r)):s;for(let l=0;l<r;l++){const f=this.pickTrial(n),v=t[f],{loadingMatrix:d,residualSds:p}=a[f],m=o[f];if(m===0)for(let h=0;h<i;h++){const c=se(n(),v[h]);s[h][l]=c,u[h][l]=c}else{const h=[];for(let c=0;c<m;c++)h.push(Le(n)[0]);for(let c=0;c<i;c++){const _=Le(n)[0];s[c][l]=se(Q1(_),v[c]);const q=d[c];let R=p[c]*_;for(let w=0;w<m;w++)R+=q[w]*h[w];u[c][l]=se(Q1(R),v[c])}}}return{independent:s,joint:u}}beginBlock(r){if(!(Number.isInteger(r)&&r>=0))throw new Error(`sampleCopulaMatrix: a block's row count must be a non-negative integer, got ${r}`);Jw(this.allDistribs,this.perTrialWeights,this.totalWeight,r)}pickTrial(r){const{cumulativeWeights:n}=this,t=n.length,i=r()*this.totalWeight;for(let a=0;a<t;a++)if(i<n[a])return a;return t-1}}function Jw(e,r,n,t){e.forEach((i,a)=>{const o=t*r[a]/n;for(const s of i)Zw(s,o)})}function Zw(e,r){e instanceof Pl&&e.planSampleDraws(r)}function Ne(e,r){if(e.length===0)throw new Error("combineSampleColumns: need at least one sampled column");const n=e[0].length,t=new Float64Array(n),i=new Array(e.length);for(let a=0;a<n;a++){for(let o=0;o<e.length;o++)i[o]=e[o][a];t[a]=r(i)}return t}const U7=2**30-2,o9=2654435769,zw=67108864,xw=1/9007199254740992,rq=0;function ue(e){return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,e>>>0}function mr(e,r){return e<<r|e>>>32-r}function eq(e,r){const o=e.length,s=Math.floor(o/16);let u=r>>>0,l=u,f=u,v=u;const d=c=>e[c]|e[c+1]<<8|e[c+2]<<16|e[c+3]<<24;for(let c=0;c<s;c++){const _=c*16;let q=d(_),R=d(_+4),w=d(_+8),b=d(_+12);q=Math.imul(q,597399067),q=mr(q,15),q=Math.imul(q,2869860233),u^=q,u=mr(u,19),u=u+l|0,u=Math.imul(u,5)+1444728091|0,R=Math.imul(R,2869860233),R=mr(R,16),R=Math.imul(R,951274213),l^=R,l=mr(l,17),l=l+f|0,l=Math.imul(l,5)+197830471|0,w=Math.imul(w,951274213),w=mr(w,17),w=Math.imul(w,2716044179),f^=w,f=mr(f,15),f=f+v|0,f=Math.imul(f,5)+2530024501|0,b=Math.imul(b,2716044179),b=mr(b,18),b=Math.imul(b,597399067),v^=b,v=mr(v,13),v=v+u|0,v=Math.imul(v,5)+850148119|0}const p=s*16,m=o&15,h=(c,_)=>m>c?e[p+c]<<_:0;if(m>12){let c=h(14,16)^h(13,8)^h(12,0);c=Math.imul(c,2716044179),c=mr(c,18),c=Math.imul(c,597399067),v^=c}if(m>8){let c=h(11,24)^h(10,16)^h(9,8)^h(8,0);c=Math.imul(c,951274213),c=mr(c,17),c=Math.imul(c,2716044179),f^=c}if(m>4){let c=h(7,24)^h(6,16)^h(5,8)^h(4,0);c=Math.imul(c,2869860233),c=mr(c,16),c=Math.imul(c,951274213),l^=c}if(m>0){let c=h(3,24)^h(2,16)^h(1,8)^h(0,0);c=Math.imul(c,597399067),c=mr(c,15),c=Math.imul(c,2869860233),u^=c}return u^=o,l^=o,f^=o,v^=o,u=u+l|0,u=u+f|0,u=u+v|0,l=l+u|0,f=f+u|0,v=v+u|0,u=ue(u),l=ue(l),f=ue(f),v=ue(v),u=u+l|0,u=u+f|0,u=u+v|0,l=l+u|0,f=f+u|0,v=v+u|0,[u>>>0,l>>>0,f>>>0,v>>>0]}const nq=new TextEncoder;function tq(e){return eq(nq.encode(e),rq)}function iq(e,r){return ue(e+Math.imul(r,o9)>>>0)}function aq(e,r){if(!Number.isInteger(r)||r<0||r>U7)throw new Error(`a seeded stream index must be an integer in [0, ${U7}], got ${r}`);const n=new Uint32Array(4);for(let t=0;t<4;t++)n[t]=iq(e[t],4*r+t+1);return n[0]===0&&n[1]===0&&n[2]===0&&n[3]===0&&(n[0]=o9),n}function oq(e){if(e.length!==4)throw new Error(`a xoshiro128** state has 4 words, got ${e.length}`);let r=e[0]|0,n=e[1]|0,t=e[2]|0,i=e[3]|0;if((r|n|t|i)===0)throw new Error("a xoshiro128** state must not be all zero");return()=>{let a=Math.imul(mr(Math.imul(n,5),7),9),o=n<<9;t^=r,i^=n,n^=t,r^=i,t^=o,i=i<<11|i>>>21;const s=a>>>5;return a=Math.imul(mr(Math.imul(n,5),7),9),o=n<<9,t^=r,i^=n,n^=t,r^=i,t^=o,i=i<<11|i>>>21,(s*zw+(a>>>6))*xw}}function sq(e,r){return oq(aq(e,r))}const uq=[256,512,1024,2048],lq=4096,fq=256,vq={"whole-plot":{rampChunkRows:uq,steadyChunkRows:lq},"sweep-share":{rampChunkRows:[],steadyChunkRows:fq}},cq={"whole-plot":26e3,"sweep-share":1024};function dq(e,r){if(!(Number.isInteger(e)&&e>=0))throw new Error(`a pool's ${r} is a non-negative integer, got ${e}`)}function hq(e,r){dq(r,"chunk index");const{rampChunkRows:n,steadyChunkRows:t}=vq[e];return r<n.length?n[r]:t}function mq(e){return cq[e]}const Ie=65536,pq=64,J1=8192;class wr{constructor(r){this.representation=r}static fold(r,n){if(n.length===0){if(r===void 0)throw new Error("McDrawDistribution.fold: a distribution needs at least one draw");return r}const t=_q(n);if(r===void 0)return t.length<=Ie?new wr({kind:"exact",sortedDraws:t}):wr.binnedFromSortedDraws(t);const i=r.representation;if(i.kind==="binned")return new wr(qq(i,t));const a=gq(i.sortedDraws,t);return a.length<=Ie?new wr({kind:"exact",sortedDraws:a}):wr.binnedFromSortedDraws(a)}static binnedFromSortedDraws(r){const n=r.length;if(n===0)throw new Error("McDrawDistribution.binnedFromSortedDraws: a distribution needs at least one draw");for(let o=0;o<n;o++){if(!Number.isFinite(r[o]))throw new Error(`McDrawDistribution: draw ${r[o]} at index ${o} is not finite`);if(o>0&&r[o]<r[o-1])throw new Error(`McDrawDistribution.binnedFromSortedDraws: draws are not sorted at index ${o}`)}const t=wq(r,$q(n)),i=new Float64Array(t.length),a=new Float64Array(Math.max(t.length-1,0));return u9(r,0,n,t,0,i,a),new wr(hl(t,i,a))}static fromData(r){switch(r.kind){case"exact":{const n=Ee(r.sortedDraws,"sortedDraws");if(n.length===0)throw new Error("McDrawDistribution.fromData: an exact distribution needs at least one draw");if(n.length>Ie)throw new Error(`McDrawDistribution.fromData: ${n.length} exact draws is more than the exact capacity (${Ie}); past it a distribution is binned`);for(let t=0;t<n.length;t++){if(!Number.isFinite(n[t]))throw new Error(`McDrawDistribution.fromData: draw ${n[t]} at index ${t} is not finite`);if(t>0&&s9(n[t],n[t-1]))throw new Error(`McDrawDistribution.fromData: draws are not sorted at index ${t}`)}return new wr({kind:"exact",sortedDraws:n})}case"binned":{const n=Ee(r.edges,"edges"),t=Ee(r.edgeDrawCounts,"edgeDrawCounts"),i=Ee(r.intervalDrawCounts,"intervalDrawCounts");if(n.length===0)throw new Error("McDrawDistribution.fromData: a binned distribution needs at least one edge");if(t.length!==n.length)throw new Error(`McDrawDistribution.fromData: ${t.length} edge draw counts for ${n.length} edges`);if(i.length!==n.length-1)throw new Error(`McDrawDistribution.fromData: ${i.length} interval draw counts for ${n.length} edges (one per interval between them)`);for(let a=0;a<n.length;a++){if(!Number.isFinite(n[a]))throw new Error(`McDrawDistribution.fromData: edge ${n[a]} at index ${a} is not finite`);if(a>0&&!(n[a]>n[a-1]))throw new Error(`McDrawDistribution.fromData: edges are not strictly ascending at index ${a}`);const o=t[a];if(!(Number.isInteger(o)&&o>=1))throw new Error(`McDrawDistribution.fromData: edge draw count ${o} at index ${a} is not an integer of at least 1 (every edge is a draw)`);if(a<i.length){const s=i[a];if(!(Number.isInteger(s)&&s>=0))throw new Error(`McDrawDistribution.fromData: interval draw count ${s} at index ${a} is not a non-negative integer`)}}return new wr(hl(n,t,i))}default:{const n=r.kind;throw new Error(`McDrawDistribution.fromData: unknown representation kind ${JSON.stringify(n)}`)}}}toData(){const r=this.representation;return r.kind==="exact"?{kind:"exact",sortedDraws:r.sortedDraws}:{kind:"binned",edges:r.edges,edgeDrawCounts:r.edgeDrawCounts,intervalDrawCounts:r.intervalDrawCounts}}get drawCount(){const r=this.representation;return r.kind==="exact"?r.sortedDraws.length:r.drawCount}get retainedFloatCount(){const r=this.representation;return r.kind==="exact"?r.sortedDraws.length:r.edges.length+r.edgeDrawCounts.length+r.intervalDrawCounts.length+r.drawCountBelowEdge.length}get isExact(){return this.representation.kind==="exact"}support(){const r=this.representation,n=r.kind==="exact"?r.sortedDraws:r.edges;return[n[0],n[n.length-1]]}countOfDrawsBelow(r){return this.countOfDraws(r,!1)}countOfDrawsAtOrBelow(r){return this.countOfDraws(r,!0)}quantileAtLevel(r){if(!(r>0&&r<1))throw new Error(`McDrawDistribution.quantileAtLevel: level ${r} is not in (0, 1)`);return this.valueAtCumulativeDrawCount(this.drawCount*r)}valueAtCumulativeDrawCount(r){const n=this.representation,t=this.drawCount;if(!(r>=0&&r<=t))throw new Error(`McDrawDistribution.valueAtCumulativeDrawCount: ${r} is not in [0, ${t}]`);return n.kind==="exact"?n.sortedDraws[Math.min(Math.floor(r),t-1)]:bq(n,r)}exactSortedDraws(){const r=this.representation;if(r.kind!=="exact")throw new Error("McDrawDistribution.exactSortedDraws: the distribution is binned, so it holds no draws");return r.sortedDraws}binnedGrid(){const r=this.representation;if(r.kind!=="binned")throw new Error("McDrawDistribution.binnedGrid: the distribution is exact, so it has no grid");return{edges:r.edges,edgeDrawCounts:r.edgeDrawCounts,intervalDrawCounts:r.intervalDrawCounts}}countOfDraws(r,n){if(Number.isNaN(r))throw new Error("McDrawDistribution: cannot count draws below NaN");const t=this.representation;if(t.kind==="exact")return De(t.sortedDraws,r,n);const{edges:i}=t,a=i.length-1;if(r<i[0])return 0;if(r>i[a])return t.drawCount;const o=De(i,r,!0)-1,s=t.drawCountBelowEdge[o];if(i[o]===r)return n?s+t.edgeDrawCounts[o]:s;const u=i[o],l=i[o+1];return s+t.edgeDrawCounts[o]+(r-u)/(l-u)*t.intervalDrawCounts[o]}}function Ee(e,r){if(!ml(e))throw new Error(`McDrawDistribution.fromData: ${r} is not a Float64Array`);return e}function _q(e){for(let n=0;n<e.length;n++)if(!Number.isFinite(e[n]))throw new Error(`McDrawDistribution.fold: draw ${e[n]} at block index ${n} is not finite`);const r=new Float64Array(e);return r.sort(),r}function s9(e,r){return e<r||e===0&&r===0&&Object.is(e,-0)&&Object.is(r,0)}function gq(e,r){const n=e.length,t=new Float64Array(n+r.length);let i=0,a=0;for(let o=0;o<r.length;o++){const s=r[o];for(;i<n&&!s9(s,e[i]);)t[a++]=e[i++];t[a++]=s}for(;i<n;)t[a++]=e[i++];return t}function De(e,r,n){let t=0,i=e.length;for(;t<i;){const a=t+i>>>1,o=e[a];o<r||n&&o===r?t=a+1:i=a}return t}function $q(e){const r=Math.min(pq,e),n=new Int32Array(2*r+J1+1);let t=0;for(let a=0;a<r;a++)n[t++]=a,n[t++]=e-1-a;for(let a=0;a<=J1;a++)n[t++]=Math.round(a*(e-1)/J1);n.sort();let i=0;for(let a=0;a<n.length;a++)(i===0||n[a]!==n[i-1])&&(n[i++]=n[a]);return n.slice(0,i)}function wq(e,r){const n=new Float64Array(r.length);let t=0;for(let i=0;i<r.length;i++){const a=e[r[i]];(t===0||a!==n[t-1])&&(n[t++]=a)}return n.slice(0,t)}function u9(e,r,n,t,i,a,o){const s=t.length-1;let u=i;for(let l=r;l<n;l++){const f=e[l];for(;u<s&&t[u+1]<=f;)u++;f===t[u]?a[u]+=1:o[u]+=1}}function hl(e,r,n){const t=new Float64Array(e.length);let i=0;for(let a=0;a<e.length;a++)t[a]=i,i+=r[a]+(a<n.length?n[a]:0);return{kind:"binned",edges:e,edgeDrawCounts:r,intervalDrawCounts:n,drawCountBelowEdge:t,drawCount:i}}function W7(e,r,n){const t=[],i=[];for(let a=r;a<n;a++){const o=e[a];t.length>0&&o===t[t.length-1]?i[i.length-1]+=1:(t.push(o),i.push(1))}return{values:t,counts:i}}function qq(e,r){const n=e.edges,t=n[0],i=n[n.length-1],a=De(r,t,!1),o=De(r,i,!0),s=W7(r,0,a),u=W7(r,o,r.length),l=s.values.length,f=l+n.length+u.values.length;let v=n;f!==n.length&&(v=new Float64Array(f),v.set(s.values,0),v.set(n,l),v.set(u.values,l+n.length));const d=new Float64Array(f);d.set(s.counts,0),d.set(e.edgeDrawCounts,l),d.set(u.counts,l+n.length);const p=new Float64Array(f-1);return p.set(e.intervalDrawCounts,l),u9(r,a,o,v,l,d,p),hl(v,d,p)}function bq(e,r){const{edges:n,edgeDrawCounts:t,intervalDrawCounts:i,drawCountBelowEdge:a}=e;let o=0,s=n.length;for(;o<s;){const p=o+s>>>1;a[p]+t[p]>r?s=p:o=p+1}if(o===n.length)return n[n.length-1];if(a[o]<=r)return n[o];const u=o-1,l=a[u]+t[u],f=i[u],v=n[u],d=n[o];return v+(r-l)/f*(d-v)}const X7=.5,K7=.05,V7=.95;function l9(e){return{location:e.location,median:e.median,p5:e.p5,p95:e.p95,count:e.count,totalDrawCount:e.totalDrawCount,leftOutDrawCounts:e.leftOutDrawCounts}}function Rq(e){var r;return{...l9(e),distribution:((r=e.distribution)==null?void 0:r.toData())??null}}const Z1={negativeInfiniteDraws:0,positiveInfiniteDraws:0,nanDraws:0};class Kr{constructor(r,n,t,i){this.runningStatistic=r,this.keptDistribution=n,this.allZerosPointMass=t,this.nonFiniteDrawCounts=i}static empty(r){return new Kr(a8(r),void 0,void 0,Z1)}get statistic(){return this.runningStatistic.statistic}get totalDrawCount(){const{negativeInfiniteDraws:r,positiveInfiniteDraws:n,nanDraws:t}=this.nonFiniteDrawCounts;return Vr(this.runningStatistic)+r+n+t}get retainedFloatCount(){var r,n;return(((r=this.keptDistribution)==null?void 0:r.retainedFloatCount)??0)+(((n=this.allZerosPointMass)==null?void 0:n.retainedFloatCount)??0)}fold(r){return this.statistic===Cr?this.foldGeometricMeanBlock(r):this.foldMeanBlock(r)}foldGeometricMeanBlock(r){const n=ol(this.runningStatistic,r);if(o8(n))return new Kr(n,void 0,wr.fold(this.allZerosPointMass,r),Z1);const t=Y7(r,a=>a===0||a===1/0),i=t.length===0?this.keptDistribution:wr.fold(this.keptDistribution,t);return new Kr(n,i,void 0,Z1)}foldMeanBlock(r){let{negativeInfiniteDraws:n,positiveInfiniteDraws:t,nanDraws:i}=this.nonFiniteDrawCounts;for(let u=0;u<r.length;u++){const l=r[u];l===-1/0?n++:l===1/0?t++:Number.isNaN(l)&&i++}const a=Y7(r,u=>!Number.isFinite(u)),o=ol(this.runningStatistic,a),s=a.length===0?this.keptDistribution:wr.fold(this.keptDistribution,a);return new Kr(o,s,void 0,{negativeInfiniteDraws:n,positiveInfiniteDraws:t,nanDraws:i})}summary(){const r=this.totalDrawCount;if(r===0)throw new Error("McFormDrawAccumulator.summary: no draws folded yet, so there is nothing to summarize");return this.statistic===Cr?this.geometricMeanSummary(r):this.meanSummary(r)}geometricMeanSummary(r){const n=s8(this.runningStatistic),t=this.allZerosPointMass!==void 0?{zeroDraws:0,positiveInfiniteDraws:0,negativeInfiniteDraws:0,nanDraws:0}:{zeroDraws:this.runningStatistic.zeroDraws,positiveInfiniteDraws:this.runningStatistic.infiniteDraws,negativeInfiniteDraws:0,nanDraws:0},i=this.allZerosPointMass??this.keptDistribution;if(i===void 0)throw new Error(`every one of the ${r.toLocaleString()} sampled values is exactly 0 or infinite (and not all are 0), so there is nothing to summarize`);return{location:n,median:i.quantileAtLevel(X7),p5:i.quantileAtLevel(K7),p95:i.quantileAtLevel(V7),count:i.drawCount,distribution:i,totalDrawCount:r,leftOutDrawCounts:t}}meanSummary(r){const{negativeInfiniteDraws:n,positiveInfiniteDraws:t,nanDraws:i}=this.nonFiniteDrawCounts,a=this.keptDistribution,o=(a==null?void 0:a.drawCount)??0,s=l=>{const f=Math.min(Math.floor(r*l),r-1);return f<n?-1/0:f<n+o?a.valueAtCumulativeDrawCount(Math.min(r*l-n,o)):f<n+o+t?1/0:NaN};let u;return i>0||n>0&&t>0?u=NaN:t>0?u=1/0:n>0?u=-1/0:u=this.runningStatistic.mean,{location:{statistic:fe,value:u},median:s(X7),p5:s(K7),p95:s(V7),count:r,distribution:a,totalDrawCount:r,leftOutDrawCounts:{zeroDraws:0,positiveInfiniteDraws:t,negativeInfiniteDraws:n,nanDraws:i}}}}function Y7(e,r){let n=0;for(let a=0;a<e.length;a++)r(e[a])&&n++;if(n===0)return e;const t=new Float64Array(e.length-n);let i=0;for(let a=0;a<e.length;a++)r(e[a])||(t[i++]=e[a]);return t}function Tl(e){return JSON.stringify(e,(r,n)=>{if(typeof n=="function"||typeof n=="symbol")throw new Error(`live MC key parts must be JSON-serializable data; got a ${typeof n}. Identify a combine function by a string tag / form id instead.`);return n})}const yq=4096,Mq=12e6,Lq="sample-pool",Sr="form-draws",kl="running-statistic",z1=[Sr,kl];function x1(){return{hits:0,incrementalFolds:0,startOvers:0,blockFolds:0}}function Nq(e){return e.kind===Sr?e.accumulator.retainedFloatCount:0}function Iq(e,r){return e===Sr?{kind:e,accumulator:Kr.empty(r)}:{kind:e,running:a8(r)}}function Eq(e,r){return e.kind===Sr?{kind:e.kind,accumulator:e.accumulator.fold(r)}:{kind:e.kind,running:ol(e.running,r)}}function j7(e){return e.kind===Sr?e.accumulator.statistic:e.running.statistic}function Q7(e,r){return e.kind===Sr?`accumulator memo: an entry accumulating a ${e.accumulator.statistic} was asked for as a ${r}`:`accumulator memo: a running ${e.running.statistic} was asked for as a ${r}`}function J7(e,r){return e.kind===Sr?{kind:e.kind,accumulator:e.accumulator,blocksFoldedNow:r}:{kind:e.kind,running:e.running,blocksFoldedNow:r}}function f9(e){if(e.kind!==Sr)throw new Error(`accumulator memo: expected a form's draws, found a ${e.kind}`);return e}function Fl(e){if(e.kind!==kl)throw new Error(`accumulator memo: expected a running statistic, found a ${e.kind}`);return e}function Z7(e,r,n){return Tl([Lq,e,r,...n])}class Aq{constructor(){Y(this,"entries",new Map);Y(this,"retainedFloatsTotal",0);Y(this,"servedCountsByKind",new Map(z1.map(r=>[r,x1()])))}formDrawAccumulatorOverPoolBlocks(r,n,t,i){const[a]=this.foldEntriesOverPoolBlocks(r,[{kind:Sr,keySuffixParts:n,statistic:t,drawsOfBlock:i}],()=>{});if(a.kind==="error")throw a.error;return f9(a).accumulator}runningLocationStatisticOverPoolBlocks(r,n,t,i){const[a]=this.foldEntriesOverPoolBlocks(r,[{kind:kl,keySuffixParts:n,statistic:t,drawsOfBlock:i}],()=>{});if(a.kind==="error")throw a.error;return Fl(a).running}foldEntriesOverPoolBlocks(r,n,t){const{poolToken:i,blockCount:a}=r;if(!Number.isInteger(a)||a<1)throw new Error(`accumulator memo: a pool evaluated against has at least one block, got ${a}`);const o=new Map,s=n.map(f=>{const v=this.entryFoldState(i,a,f),d=o.get(v.key);return d!==void 0?{state:d,repeated:!0,statistic:f.statistic}:(o.set(v.key,v),{state:v,repeated:!1,statistic:f.statistic})}),u=[...o.values()],l=Math.min(a,...u.map(f=>f.error===null?f.blocksFolded:a));for(let f=l;f<a;f++)if(u.some(v=>v.error===null&&v.blocksFolded===f)){t(f);for(const v of u)if(!(v.error!==null||v.blocksFolded!==f))try{v.accumulated=Eq(v.accumulated,v.fold.drawsOfBlock(f)),v.blocksFolded+=1,this.servedCountsByKind.get(v.fold.kind).blockFolds++}catch(d){v.error={foldError:d}}}return s.map(({state:f,repeated:v,statistic:d})=>{var h;if(f.error!==null)return{kind:"error",error:f.error.foldError};const p=this.servedCountsByKind.get(f.fold.kind);if(v)return j7(f.accumulated)!==d?{kind:"error",error:new Error(Q7(f.accumulated,d))}:(p.hits++,J7(f.accumulated,0));const m=a-(((h=f.held)==null?void 0:h.blocksFolded)??0);return f.held!==void 0&&m===0?(p.hits++,this.refreshRecency(f.key,f.held)):(f.held===void 0?p.startOvers++:p.incrementalFolds++,this.store(f.key,{accumulated:f.accumulated,blocksFolded:a,retainedFloats:Nq(f.accumulated)})),J7(f.accumulated,m)})}blocksFoldedOf(r,n,t){var i;return((i=this.entries.get(Z7(r,n,t)))==null?void 0:i.blocksFolded)??0}clear(){this.entries.clear(),this.retainedFloatsTotal=0,this.servedCountsByKind=new Map(z1.map(r=>[r,x1()]))}stats(r){const n=r===void 0?z1:[r],t=x1();for(const a of n){const o=this.servedCountsByKind.get(a);t.hits+=o.hits,t.incrementalFolds+=o.incrementalFolds,t.startOvers+=o.startOvers,t.blockFolds+=o.blockFolds}let i=0;for(const a of this.entries.values())n.includes(a.accumulated.kind)&&i++;return{...t,entryCount:i,retainedFloats:this.retainedFloatsTotal}}entryFoldState(r,n,t){const i=Z7(r,t.kind,t.keySuffixParts),a=this.entries.get(i),o={fold:t,key:i,held:a,accumulated:(a==null?void 0:a.accumulated)??Iq(t.kind,t.statistic),blocksFolded:(a==null?void 0:a.blocksFolded)??0,error:null};return a===void 0||(a.blocksFolded>n?o.error={foldError:new Error(`accumulator memo: an entry of pool ${r} has folded ${a.blocksFolded} blocks, but it was asked at depth ${n}; a pool's asked depth only grows, so its entries can never be ahead of it`)}:j7(a.accumulated)!==t.statistic&&(o.error={foldError:new Error(Q7(a.accumulated,t.statistic))})),o}refreshRecency(r,n){this.entries.delete(r),this.entries.set(r,n)}store(r,n){const t=this.entries.get(r);for(t!==void 0&&(this.retainedFloatsTotal-=t.retainedFloats,this.entries.delete(r)),this.entries.set(r,n),this.retainedFloatsTotal+=n.retainedFloats;(this.entries.size>yq||this.retainedFloatsTotal>Mq)&&this.entries.size>1;){const i=this.entries.keys().next().value;this.retainedFloatsTotal-=this.entries.get(i).retainedFloats,this.entries.delete(i)}}}function v9(e){return e.independent===null||e.independent===e.joint?[e.joint]:[e.joint,e.independent]}function Ae(e,r,n){return r.map(t=>{const i=e.get(t);if(i===void 0)throw new Error(`${n}: no sampled column for ${t}`);return i})}function rl(e,r){if(e.independent===null)throw new Error(`${r}: the paired sampler returned no independent arm`);return e.independent}class Ol{constructor(r,n,t){this.sampler=r,this.columnNames=n,this.drawsPair=t}static prepare(r,n){const t=[...r.svarNames,...(n==null?void 0:n.names)??[]];if(new Set(t).size!==t.length)throw new Error(n===null?`a sampling description names a svar twice (${JSON.stringify(t)})`:`barrier key collides with a svar column name (${JSON.stringify(t)})`);if(n!==null&&n.perTrialValues.length!==r.perTrialSpecs.length)throw new Error(`${n.perTrialValues.length} trials of constant columns for ${r.perTrialSpecs.length} trials`);const i=r.perTrialSpecs.map((o,s)=>{if(o.length!==r.svarNames.length)throw new Error(`trial ${s} has ${o.length} specs for ${r.svarNames.length} svars`);const u=o.map((f,v)=>Vw(f,r.svarRanges[v]??void 0));if(n===null)return u;const l=n.perTrialValues[s];if(l.length!==n.names.length)throw new Error(`trial ${s} has ${l.length} constant values for ${n.names.length} constant columns`);return[...u,...l.map(f=>a9({pairs:[[f,1],[f,1]]}))]}),a=new Qw(i,r.perTrialLloads,r.trialWeights,t);return new Ol(a,t,r.arms==="pair")}drawBlock(r,n){const t=this.drawArms(r,n),i=Sq(t);if(i!==r)throw new Error(`a block asked for at ${r} draws came back with ${i}`);return t}drawArms(r,n){const t=a=>new Map(this.columnNames.map((o,s)=>[o,a[s]]));if(!this.drawsPair)return{joint:t(this.sampler.drawBlock(r,n)),independent:null};const i=this.sampler.drawBlockPair(r,n);if(i.joint===i.independent){const a=t(i.joint);return{joint:a,independent:a}}return{joint:t(i.joint),independent:t(i.independent)}}}function Sq(e){let r=null;for(const n of v9(e))for(const[t,i]of n)if(r===null)r=i.length;else if(i.length!==r)throw new Error(`sampled block columns disagree on their draw count: ${t} has ${i.length}, an earlier column ${r}`);if(r===null)throw new Error("a sampled block with no columns has no draw count");return r}const Pq=4096,Tq=4e6;function z7(e){let r=0;for(const n of v9(e))for(const t of n.values())r+=t.length;return r}function el(e,r){return`${e}#${r}`}class kq{constructor(){Y(this,"blocks",new Map);Y(this,"retainedFloats",0)}get(r,n){const t=el(r,n),i=this.blocks.get(t);return i!==void 0&&(this.blocks.delete(t),this.blocks.set(t,i)),i}has(r,n){return this.blocks.has(el(r,n))}store(r,n,t){const i=el(r,n);if(this.blocks.has(i))throw new Error(`sample block cache: block ${n} of pool ${r} is already cached`);for(this.blocks.set(i,t),this.retainedFloats+=z7(t);(this.blocks.size>Pq||this.retainedFloats>Tq)&&this.blocks.size>1;){const a=this.blocks.keys().next().value;this.retainedFloats-=z7(this.blocks.get(a)),this.blocks.delete(a)}}clear(){this.blocks.clear(),this.retainedFloats=0}stats(){return{entryCount:this.blocks.size,retainedFloats:this.retainedFloats}}}const c9=4096,Fq=256,Oq=4096,Dq=1024,Cq="mcsampler-outer-",Te={joint:[],independent:["independent"]},d9="form",x7="barrier";function r8(e){return`independent-arm:${e}`}function Bq(e){return e instanceof Error?e.message:String(e)}function le(e){return{kind:"error",message:Bq(e)}}function Hq(e,r){const n=Object.keys(r).sort().map(t=>[t,r[t]]);return Tl([e,n])}class Gq{constructor(r){Y(this,"blockCache",new kq);Y(this,"accumulatorMemo",new Aq);Y(this,"poolRecords",new Dr(c9));Y(this,"preparedSamplers",new Dr(Fq));Y(this,"resolvedTargets",new Dr(Oq));Y(this,"outerPools",new Dr(Dq));Y(this,"nextOuterPoolNumber",1);Y(this,"blocksFirstDrawn",0);Y(this,"blocksDrawnAgain",0);Y(this,"chunksDrawnEver",0);Y(this,"outerStagesDrawnEver",0);this.dependencies=r}foldPoolTargets(r){const n=r.targets.map(a=>{const o=this.resolvedTarget(a.target);if(o.sampleStage!==void 0)throw new Error(`form ${o.key} contains E[·] barriers, so it is evaluated as a barrier composite, never as a pool target`);return o}),t=this.chunkedPoolInRequest(r.pool);let i;try{const a=this.accumulatorMemo.foldEntriesOverPoolBlocks(tl(t),r.targets.map((o,s)=>this.poolTargetFold(t,o,n[s])),o=>this.drawBlocksNotYetDrawn(t,o+1));this.drawBlocksNotYetDrawn(t,t.blockCount),i=a.map((o,s)=>Uq(o,r.targets[s]))}catch(a){i=r.targets.map(()=>le(a))}return{poolToken:r.pool.token,depth:r.pool.depth,outcomes:i}}evaluateBarrierComposite(r){const n=this.resolvedTarget(r.target),t=n.sampleStage;if(t===void 0)throw new Error(`form ${n.key} contains no E[·] barrier, so it is evaluated as a pool target, never as a barrier composite`);const i=n.barrierRegistry;if(i===void 0)throw new Error(`form ${n.key} contains an E[·] barrier but resolved with no barrier registry`);const a=r.outer.description.arms,{budgetRole:o}=r.outer;for(const w of r.innerPools){if(w.description.arms!==a)throw new Error(`an inner pool of form ${n.key} draws arms ${w.description.arms}, its outer stage ${a}`);if(w.budgetRole!==o)throw new Error(`an inner pool of form ${n.key} has budget role ${w.budgetRole}, its outer stage ${o}`)}if(r.innerPools.length!==r.outer.description.perTrialSpecs.length)throw new Error(`form ${n.key}: ${r.innerPools.length} inner pools for ${r.outer.description.perTrialSpecs.length} trials`);const s=t.params.filter(w=>w.barrier).map(w=>{const b=i[w.name];if(b===void 0)throw new Error(`form ${n.key}: barrier ${w.name} is not in the barrier registry`);return{barrierKey:w.name,entry:b}}),u=r.innerPools.map(w=>w.depth),l=(w,b)=>{const E=le(w);return{innerDepths:u,outerDrawCount:b,joint:E,independent:a==="pair"?E:null}},f=r.innerPools.map(w=>this.chunkedPoolInRequest(w)),v=[],d=[];try{for(const w of f){const b=a==="pair"?["joint","independent"]:["joint"],E=this.barrierMeans(w,b.flatMap(N=>s.map(({barrierKey:A,entry:I})=>({arm:N,barrierKey:A,entry:I}))));v.push(E.slice(0,s.length)),a==="pair"&&d.push(E.slice(s.length))}}catch(w){return l(w,null)}const p=s.map(({barrierKey:w})=>w),m={names:[...p,...a==="pair"?p.map(r8):[]],perTrialValues:v.map((w,b)=>[...w,...a==="pair"?d[b]:[]])},h=this.outerPoolFor([...r.outer.poolKeyPartsBeforeInnerStage,u,v,d,...r.outer.poolKeyPartsAfterInnerStage]),c=mq(o),_=this.poolInRequest(h.token,h.seedKeyHash,o,"outer-stage",1,()=>c,r.outer.description,m);try{this.drawBlocksNotYetDrawn(_,_.blockCount)}catch(w){return l(w,c)}const q=(w,b)=>Ae(w,t.params.map(E=>E.barrier?b(E.name):E.name),`form ${n.key}'s sample stage`),R=w=>{try{const b=this.formDrawSummaryOverPool(_,w,n,t.point,E=>w==="joint"?q(E.joint,N=>N):q(rl(E,`form ${n.key}'s outer stage`),r8));return h9(b,r.includeDistribution)}catch(b){return le(b)}};return{innerDepths:u,outerDrawCount:c,joint:R("joint"),independent:a==="pair"?R("independent"):null}}reset(){this.blockCache.clear(),this.accumulatorMemo.clear(),this.poolRecords.clear(),this.preparedSamplers.clear(),this.resolvedTargets.clear(),this.outerPools.clear(),this.blocksFirstDrawn=0,this.blocksDrawnAgain=0}poolTargetFoldedDepth(r,n){return this.accumulatorMemo.blocksFoldedOf(r,n.accumulation,nl(n))}drawnDepthOf(r){var n;return((n=this.poolRecords.get(r))==null?void 0:n.drawnBlockCount)??0}sampleBlockCacheStats(){return{...this.blockCache.stats(),blocksFirstDrawn:this.blocksFirstDrawn,blocksDrawnAgain:this.blocksDrawnAgain}}drawCounts(){return{chunksDrawn:this.chunksDrawnEver,outerStagesDrawn:this.outerStagesDrawnEver}}accumulatorMemoStats(r){return this.accumulatorMemo.stats(r)}evictCachedBlocks(){this.blockCache.clear(),this.blocksFirstDrawn=0,this.blocksDrawnAgain=0}evictAccumulators(){this.accumulatorMemo.clear()}resolvedTarget(r){const n=Hq(r.formId,r.cparamValues);let t=this.resolvedTargets.get(n);if(t===void 0&&(t=this.dependencies.resolveFormTarget(r.formId,r.cparamValues),this.resolvedTargets.set(n,t)),t.key!==r.targetKey)throw new Error(`the live-MC sampler resolved form ${r.formId} at ${JSON.stringify(r.cparamValues)} to target key ${JSON.stringify(t.key)}, but the main thread sent ${JSON.stringify(r.targetKey)}: the two realms' registries disagree`);return t}poolTargetFold(r,n,t){const i=`form ${t.key}`;if(n.accumulation==="running-statistic")return{kind:"running-statistic",keySuffixParts:nl(n),statistic:t.locationStatistic,drawsOfBlock:o=>Ne(Ae(this.blockArms(r,o).joint,t.params,i),t.point)};const{arm:a}=n;return{kind:"form-draws",keySuffixParts:nl(n),statistic:t.locationStatistic,drawsOfBlock:o=>{const s=this.blockArms(r,o);return Ne(Ae(a==="joint"?s.joint:rl(s,i),t.params,i),t.point)}}}formDrawSummaryOverPool(r,n,t,i,a){return this.accumulatorMemo.formDrawAccumulatorOverPoolBlocks(tl(r),[...Te[n],d9,t.key],t.locationStatistic,o=>Ne(a(this.blockArms(r,o)),i)).summary()}barrierMeans(r,n){const t=this.accumulatorMemo.foldEntriesOverPoolBlocks(tl(r),n.map(({arm:i,barrierKey:a,entry:o})=>({kind:"running-statistic",keySuffixParts:o.cparamBindingKey===void 0?[...Te[i],x7,a]:[...Te[i],x7,a,o.cparamBindingKey],statistic:fe,drawsOfBlock:s=>{const u=this.blockArms(r,s),l=i==="joint"?u.joint:rl(u,`barrier ${a}'s inner stage`),f=Ne(Ae(l,o.params,`barrier ${a}'s inner sample`),o.point);for(const v of f)if(!Number.isFinite(v))throw new Error(`barrier ${a}: non-finite operand draw (${v})`);return f}})),i=>this.drawBlocksNotYetDrawn(r,i+1));return this.drawBlocksNotYetDrawn(r,r.blockCount),t.map((i,a)=>{if(i.kind==="error")throw i.error;const{barrierKey:o}=n[a],{running:s,blocksFoldedNow:u}=Fl(i),l=s.mean;if(!Number.isFinite(l))throw new Error(`barrier ${o}: non-finite mean (${l})`);if(u>0){const f=u8(s)/Math.abs(l);console.debug(`[E-barrier] ${o}: n=${Vr(s)} mean=${l} relSE=${f}`)}return l})}chunkedPoolInRequest(r){const{token:n,seedKeyHash:t,budgetRole:i,depth:a,description:o}=r;if(!(Number.isInteger(a)&&a>=1))throw new Error(`pool ${n} was sent at depth ${a}; a request asks for at least one chunk`);return this.poolInRequest(n,t,i,"chunk",a,s=>hq(i,s),o,null)}poolInRequest(r,n,t,i,a,o,s,u){let l=this.poolRecords.get(r);if(l===void 0)l={seedKeyHash:n,budgetRole:t,drawnBlockCount:0},this.poolRecords.set(r,l);else{if(l.seedKeyHash.some((f,v)=>f!==n[v]))throw new Error(`pool ${r} was sent with another seed than before: a pool token names one content key, never two`);if(l.budgetRole!==t)throw new Error(`pool ${r} was sent with budget role ${t}, but was drawn as ${l.budgetRole}: a pool token names one role, never two`)}return{token:r,seedKeyHash:n,drawKind:i,blockCount:a,rowsOfBlock:o,description:s,constantColumns:u,record:l}}drawBlocksNotYetDrawn(r,n){const{record:t}=r;for(let i=t.drawnBlockCount;i<n;i++)this.blockCache.has(r.token,i)||(this.blockCache.store(r.token,i,this.drawBlock(r,i)),this.blocksFirstDrawn++),t.drawnBlockCount=i+1}blockArms(r,n){const t=this.blockCache.get(r.token,n);if(t!==void 0)return t;if(n>=r.record.drawnBlockCount)throw new Error(`pool ${r.token}: block ${n} was asked for before the request drew the blocks it lacked`);const i=this.drawBlock(r,n);return this.blocksDrawnAgain++,this.blockCache.store(r.token,n,i),i}drawBlock(r,n){let t=this.preparedSamplers.get(r.token);t===void 0&&(t=Ol.prepare(r.description,r.constantColumns),this.preparedSamplers.set(r.token,t));const i=t.drawBlock(r.rowsOfBlock(n),sq(r.seedKeyHash,n));return r.drawKind==="chunk"?this.chunksDrawnEver++:this.outerStagesDrawnEver++,i}outerPoolFor(r){const n=Tl(r),t=this.outerPools.get(n);if(t!==void 0)return t;const i={token:`${Cq}${this.nextOuterPoolNumber++}`,seedKeyHash:tq(n)};return this.outerPools.set(n,i),i}}function nl(e){const r=e.accumulation==="running-statistic"?"joint":e.arm;return[...Te[r],d9,e.target.targetKey]}function tl(e){return{poolToken:e.token,blockCount:e.blockCount}}function Uq(e,r){if(e.kind==="error")return le(e.error);try{if(r.accumulation==="running-statistic"){const{running:n}=Fl(e);return{kind:"running-statistic",location:s8(n),drawCount:Vr(n),standardError:u8(n)}}return h9(f9(e).accumulator.summary(),r.includeDistribution)}catch(n){return le(n)}}function h9(e,r){return r?{kind:"form-draws",summary:Rq(e)}:{kind:"form-draw-statistics",statistics:l9(e)}}const Wq=4096,Xq=5e5;function il(e){return e.perTrialSpecs.reduce((r,n)=>r+n.length,0)}class Kq{constructor(){Y(this,"descriptions",new Map);Y(this,"heldSpecs",0)}remember(r,n){this.forget(r),this.descriptions.set(r,n),this.heldSpecs+=il(n);for(const[t,i]of this.descriptions){if(this.descriptions.size<=Wq&&this.heldSpecs<=Xq||t===r)break;this.descriptions.delete(t),this.heldSpecs-=il(i)}}lookUp(r){const n=this.descriptions.get(r);return n===void 0?null:(this.descriptions.delete(r),this.descriptions.set(r,n),n)}clear(){this.descriptions.clear(),this.heldSpecs=0}get size(){return this.descriptions.size}forget(r){const n=this.descriptions.get(r);n!==void 0&&(this.descriptions.delete(r),this.heldSpecs-=il(n))}}const e8={runs:[],describedPools:new Map,poolFolds:new Map,composites:new Map,namedPoolTokens:new Set,answerable:[]};function al(e){return e instanceof Error?e.message:String(e)}function n8(e){return e.kind==="pool-fold"?[e.request.pool.token]:e.request.innerPools.map(r=>r.token)}class Vq{constructor(r){Y(this,"service");Y(this,"loadedAid",null);Y(this,"registries",null);Y(this,"loadGeneration",0);Y(this,"demand",e8);Y(this,"unanswered",[]);Y(this,"catchUpUpdateIntervalMs",0);Y(this,"catchUpLastPostMs",new Map);Y(this,"regenerations",[]);Y(this,"runs",new D9);Y(this,"depthsReached",new Dr(c9));Y(this,"runPoolSnapshots",new Map);Y(this,"descriptions",new Kq);Y(this,"turnScheduled",!1);this.dependencies=r,this.service=new Gq({resolveFormTarget:(n,t)=>{const i=this.registries;if(i===null)throw new Error(`the live-MC sampler has no form registry loaded, so it cannot resolve form ${n}`);const a=i.formRegistry[n];if(a===void 0)throw new Error(`the live-MC sampler's form registry (${this.loadedAid}) has no form ${n}`);return N9(n,a,t,i.barrierRegistry??void 0)}})}receive(r){switch(r.kind){case"load-jprob":this.load(r.aid);return;case"demand":if(this.loadedAid===null){this.fail("a demand arrived before any jprob was loaded");return}try{this.takeDemand(r)}catch(n){this.fail(al(n));return}this.scheduleTurnIfWork();return;default:{const n=r.kind;this.fail(`a message of unknown kind ${JSON.stringify(n)}`)}}}receiveUnreadable(){this.fail("the live-MC sampler received a message it could not deserialize")}introspection(){return this.service}forgetPoolDescriptions(){this.descriptions.clear()}takeDemand(r){const n=this.demand,t=this.demandInHand(r),i=this.runs.reconcile(r.runs,o=>this.runOffer(o,t));for(const o of i.stopped)this.closeRun(o,n);for(const{runId:o,unit:s}of i.unitsLeaving)this.postFinal(o,s,n);this.demand=t,this.unanswered=t.answerable.map(o=>({demanded:o,checkedAgainstDepthsReached:!1,failedTargetIndexes:new Set})),this.catchUpUpdateIntervalMs=r.catchUpUpdateIntervalMs;const a=new Set(t.answerable.flatMap(o=>o.kind==="pool-fold"?[o.request.pool.token]:[]));for(const o of[...this.catchUpLastPostMs.keys()])a.has(o)||this.catchUpLastPostMs.delete(o);this.regenerations=this.runs.activeRuns().flatMap(o=>o.poolTokens.filter(s=>{const u=t.describedPools.get(s);return u!==void 0&&u.depth>this.depthReached(s)})),this.closeEndedRuns()}demandInHand(r){const n=new Set,t=[],i=new Set;for(const f of r.requests){for(const v of n8(f))i.add(v);if(f.kind==="pool-fold"){const v=this.describedPool(f.request.pool,n);v!==null&&t.push({kind:"pool-fold",request:{...f.request,pool:v}})}else{const v=f.request.innerPools.map(d=>this.describedPool(d,n));v.every(d=>d!==null)&&t.push({kind:"barrier-composite",compositeToken:f.compositeToken,request:{...f.request,innerPools:v}})}}n.size>0&&this.post({kind:"descriptions-needed",poolTokens:[...n]});const a=new Map,o=new Map,s=new Map;for(const f of t)if(f.kind==="pool-fold")o.set(f.request.pool.token,f.request),a.set(f.request.pool.token,f.request.pool);else{s.set(f.compositeToken,f.request);for(const v of f.request.innerPools)a.has(v.token)||a.set(v.token,v)}const u=new Set(r.runs.flatMap(f=>f.poolTokens)),l=t.filter(f=>n8(f).every(v=>!u.has(v)));return{runs:r.runs,describedPools:a,poolFolds:o,composites:s,namedPoolTokens:i,answerable:l}}describedPool(r,n){if(r.description!==null)return this.descriptions.remember(r.token,r.description),{...r,description:r.description};const t=this.descriptions.lookUp(r.token);return t===null?(n.add(r.token),null):{...r,description:t}}runOffer(r,n){const t=new Set(r.poolTokens),i=r.poolTokens.filter(a=>n.poolFolds.has(a)).map(a=>({kind:"pool",poolToken:a}));for(const[a,o]of n.composites){const s=o.innerPools.map(u=>u.token);s.some(u=>t.has(u))&&i.push({kind:"composite",compositeToken:a,innerPoolTokens:s})}return{advanceablePoolTokens:new Set(r.poolTokens.filter(a=>n.describedPools.has(a))),namedPoolTokens:new Set(r.poolTokens.filter(a=>n.namedPoolTokens.has(a))),units:i}}load(r){this.dropWork(),this.service.reset(),this.descriptions.clear(),this.loadedAid=r,this.registries=null;const n=++this.loadGeneration;this.dependencies.loadFormRegistries(r).then(t=>{n===this.loadGeneration&&(this.registries=t,this.scheduleTurnIfWork())},t=>{n===this.loadGeneration&&this.fail(`could not load the form module of ${r}: ${al(t)}`)})}dropWork(){this.demand=e8,this.unanswered=[],this.catchUpLastPostMs.clear(),this.regenerations=[],this.runs.clear(),this.runPoolSnapshots.clear(),this.depthsReached.clear()}fail(r){this.dropWork(),this.post({kind:"failure",message:r})}hasWork(){return this.unanswered.length>0||this.regenerations.length>0||this.runs.hasAdvance()}scheduleTurnIfWork(){this.turnScheduled||this.registries===null||!this.hasWork()||(this.turnScheduled=!0,this.dependencies.scheduleTurn(()=>this.turn()))}turn(){if(this.turnScheduled=!1,this.registries!==null){try{!this.answerNextRequest()&&!this.regenerateNextRunPool()&&this.advanceNextRunPool()}catch(r){this.fail(al(r));return}this.scheduleTurnIfWork()}}depthReached(r){return this.depthsReached.get(r)??0}requireNotBehindDepthReached(r){const n=this.depthReached(r.token);if(r.depth<n)throw new Error(`pool ${r.token} was asked at depth ${r.depth} outside any run, behind the depth ${n} the sampler has reached and posted for it`)}answerNextRequest(){const r=this.unanswered.shift();if(r===void 0)return!1;const{demanded:n}=r;if(n.kind==="barrier-composite"){for(const s of n.request.innerPools)this.requireNotBehindDepthReached(s);const o=this.service.evaluateBarrierComposite(n.request);for(const s of n.request.innerPools)this.depthsReached.set(s.token,s.depth);return this.post({kind:"composite-snapshot",compositeToken:n.compositeToken,includeDistribution:n.request.includeDistribution,snapshot:o}),!0}const{request:t}=n;if(r.checkedAgainstDepthsReached||(this.requireNotBehindDepthReached(t.pool),r.checkedAgainstDepthsReached=!0),t.pool.depth<=this.depthReached(t.pool.token)&&this.foldTargetsFurthestBehind(t,r.failedTargetIndexes)&&this.targetsBehindOf(t,r.failedTargetIndexes).length>0)return this.postCatchUpProgressIfDue(t,r.failedTargetIndexes),this.unanswered.push(r),!0;const a=this.service.foldPoolTargets(t);return this.catchUpLastPostMs.delete(t.pool.token),this.depthsReached.set(t.pool.token,t.pool.depth),this.post({kind:"pool-snapshot",targets:t.targets,snapshot:a}),!0}targetsBehindOf(r,n){return r.targets.map((t,i)=>({target:t,index:i,standing:this.service.poolTargetFoldedDepth(r.pool.token,t)})).filter(({index:t,standing:i})=>i<r.pool.depth&&!n.has(t))}foldTargetsFurthestBehind(r,n){const t=this.targetsBehindOf(r,n);if(t.length===0)return!1;this.catchUpLastPostMs.has(r.pool.token)||this.catchUpLastPostMs.set(r.pool.token,this.dependencies.now());const i=Math.min(...t.map(({standing:s})=>s)),a=t.filter(({standing:s})=>s===i);return this.service.foldPoolTargets({pool:{...r.pool,depth:i+1},targets:a.map(({target:s})=>s)}).outcomes.forEach((s,u)=>{s.kind==="error"&&n.add(a[u].index)}),!0}postCatchUpProgressIfDue(r,n){const t=this.dependencies.now();if(t-this.catchUpLastPostMs.get(r.pool.token)<this.catchUpUpdateIntervalMs)return;const i=new Map;for(const{target:a,standing:o}of this.targetsBehindOf(r,n)){if(o<1)continue;const s=i.get(o);s===void 0?i.set(o,[a]):s.push(a)}for(const[a,o]of i)this.post({kind:"catch-up-snapshot",targets:o,snapshot:this.service.foldPoolTargets({pool:{...r.pool,depth:a},targets:o})});this.catchUpLastPostMs.set(r.pool.token,t)}regenerateNextRunPool(){var r;for(let n=this.regenerations.shift();n!==void 0;n=this.regenerations.shift()){const t=this.demand.describedPools.get(n);if(!(t===void 0||t.depth<=this.depthReached(n)))return this.service.foldPoolTargets({pool:t,targets:((r=this.demand.poolFolds.get(n))==null?void 0:r.targets)??[]}),this.depthsReached.set(n,t.depth),!0}return!1}advanceNextRunPool(){const r=this.runs.takeNextAdvance();if(r===null)return!1;const{runId:n,poolToken:t}=r,i=this.demand.describedPools.get(t);if(i===void 0)throw new Error(`run ${n} was offered pool ${t}, which the demand does not describe`);const a=this.demand.poolFolds.get(t)??null,o=Math.max(i.depth,this.depthReached(t))+1,s=this.dependencies.now(),u=this.service.foldPoolTargets({pool:{...i,depth:o},targets:(a==null?void 0:a.targets)??[]});this.depthsReached.set(t,o),this.runs.recordAdvance(n,t,s,this.service.drawnDepthOf(t)>=o),a!==null&&this.runPoolSnapshots.set(t,{targets:a.targets,snapshot:u});const l=this.dependencies.now();for(const f of this.runs.unitsDueAfterAdvance(n,t,l))this.postDue(n,f,l);return this.closeEndedRuns(),!0}postDue(r,n,t){if(n.kind==="pool"){this.postRunPoolSnapshot(r,n.poolToken)&&this.runs.recordPost(r,n,t,t);return}const i=this.demand.composites.get(n.compositeToken);if(i===void 0)return;const a=this.dependencies.now();this.postRunComposite(r,n.compositeToken,i)&&this.runs.recordPost(r,n,a,this.dependencies.now())}postFinal(r,n,t){if(n.kind==="pool"){this.postRunPoolSnapshot(r,n.poolToken),this.runPoolSnapshots.delete(n.poolToken);return}const i=t.composites.get(n.compositeToken);i!==void 0&&this.postRunComposite(r,n.compositeToken,i)}postRunPoolSnapshot(r,n){const t=this.runPoolSnapshots.get(n);return t===void 0?!1:(this.post({kind:"run-pool-snapshot",runId:r,targets:t.targets,snapshot:t.snapshot}),!0)}postRunComposite(r,n,t){const i=t.innerPools.map(o=>({...o,depth:Math.max(o.depth,this.depthReached(o.token))}));if(i.some(o=>o.depth<1))return!1;const a=this.service.evaluateBarrierComposite({...t,innerPools:i});for(const o of i)this.depthsReached.set(o.token,o.depth);return this.post({kind:"run-composite-snapshot",runId:r,compositeToken:n,snapshot:a}),!0}closeEndedRuns(){for(const r of this.runs.closeEndedRuns(this.dependencies.now()))this.closeRun(r,this.demand)}closeRun(r,n){for(const i of r.finalUnits)this.postFinal(r.runId,i,n);const t=n.runs.find(i=>i.runId===r.runId);for(const i of(t==null?void 0:t.poolTokens)??[])this.runPoolSnapshots.delete(i);this.post({kind:"run-ended",runId:r.runId})}post(r){const{value:n,transfer:t}=A9(r,`the sampler's ${r.kind} message`);this.dependencies.post(n,t)}}const Yq="../../../data/",jq="/form_fns.ts",t8=Object.assign({"../../../data/alpoker3/form_fns.ts":()=>import("./form_fns-CtAOH8d-.js"),"../../../data/bbdoom3/form_fns.ts":()=>import("./form_fns-ByFxNx0q.js"),"../../../data/covatc2/form_fns.ts":()=>import("./form_fns-BCT9IHtR.js"),"../../../data/mcovidB15/form_fns.ts":()=>import("./form_fns-WV6w_pMm.js"),"../../../data/mcovidB6/form_fns.ts":()=>import("./form_fns-DFTXSc0F.js"),"../../../data/smcov3/form_fns.ts":()=>import("./form_fns-C2vzbrQf.js"),"../../../data/tooSoonRSI/form_fns.ts":()=>import("./form_fns-D79KOoHL.js")});async function Qq(e){const r=t8[`${Yq}${e}${jq}`];if(r===void 0)throw new Error(`no form module for aid ${JSON.stringify(e)} in this build (it holds ${Object.keys(t8).length})`);const n=await r();return{formRegistry:n.FORM_REGISTRY,barrierRegistry:n.BARRIER_REGISTRY??null}}function Jq(){const e=new MessageChannel,r=[];return e.port1.onmessage=()=>{const n=r.shift();if(n===void 0)throw new Error("the live-MC sampler worker received a turn it did not schedule");n()},n=>{r.push(n),e.port2.postMessage(null)}}const Dl=self,m9=new Vq({loadFormRegistries:Qq,scheduleTurn:Jq(),post:(e,r)=>Dl.postMessage(e,[...r]),now:()=>performance.now()});Dl.addEventListener("message",e=>m9.receive(e.data));Dl.addEventListener("messageerror",()=>m9.receiveUnreadable());export{rb as a,tb as b,nb as c,zq as e,eb as i,xq as l};
