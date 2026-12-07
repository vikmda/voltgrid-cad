
import assert from 'node:assert/strict';
import { balancedPhases } from './phaseBalancer';

const emptyRes = balancedPhases([]);
assert.deepEqual(emptyRes.loads, { A: 0, B: 0, C: 0 })

const same = balancedPhases([{ id: '1', ratedCurrent: 16 }, { id: '2', ratedCurrent: 16 }, { id: '3', ratedCurrent: 16 }]);
assert.deepEqual(same.loads, { A: 16, B: 16, C: 16 });

const unbalancedRes = balancedPhases([{ id: '1', ratedCurrent: 32 },
{ id: '2', ratedCurrent: 25 },
{ id: '3', ratedCurrent: 16 },
{ id: '4', ratedCurrent: 16 },
{ id: '5', ratedCurrent: 10 },])
const values = Object.values(unbalancedRes.loads);
assert.ok(Math.max(...values) - Math.min(...values) <= 10);


console.log('✅ All phaseBalancer tests passed!');