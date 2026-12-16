import assert from 'node:assert/strict';
import { calculateCostPerGb, formatCostPerGb } from '../src/lib/pricing.ts';

// 1. 快狸小狸月付: 22 / 150 = 0.147
assert.equal(formatCostPerGb(22, 150, 'monthly', true), '¥0.147/GB');

// 2. 快狸小狸8折: 17.6 / 150 ≈ 0.117
assert.equal(formatCostPerGb(17.6, 150, 'monthly', true), '¥0.117/GB');

// 3. 快狸森狸年付 (每30天66GB): 120 / (66 * 12) ≈ 0.152
assert.equal(formatCostPerGb(120, 66, 'annual', true), '¥0.152/GB');

// 4. 快狸森狸年付8折: 96 / (66 * 12) ≈ 0.121
assert.equal(formatCostPerGb(96, 66, 'annual', true), '¥0.121/GB');

// 5. 快狸狸王一次性: 99 / 100 = 0.990
assert.equal(formatCostPerGb(99, 100, 'one_time', false), '¥0.990/GB');

// 6. 暮光加速基础/标准: 20 / 120 ≈ 0.167, 40 / 240 ≈ 0.167
assert.equal(formatCostPerGb(20, 120, 'monthly', true), '¥0.167/GB');
assert.equal(formatCostPerGb(40, 240, 'monthly', true), '¥0.167/GB');

// 7. 暮光加速年付: 109 / (70 * 12) ≈ 0.130
assert.equal(formatCostPerGb(109, 70, 'annual', true), '¥0.130/GB');

// 8. 光年梯年付: 89 / (50 * 12) ≈ 0.148
assert.equal(formatCostPerGb(89, 50, 'annual', true), '¥0.148/GB');

// 9. 季付 & 半年付
assert.equal(formatCostPerGb(60, 100, 'quarterly', true), '¥0.200/GB');
assert.equal(formatCostPerGb(120, 100, 'semiannual', true), '¥0.200/GB');

// 10. 2倍倍率: 20 / (120 / 2) ≈ 0.333
assert.equal(formatCostPerGb(20, 120, 'monthly', true, 2), '¥0.333/GB');

// 11. 未知流量: null -> '—'
assert.equal(calculateCostPerGb({ price: 19.9, trafficGb: null, cycle: 'monthly' }), null);
assert.equal(formatCostPerGb(19.9, null, 'monthly'), '—');

console.log('ALL PRICING UNIT TESTS PASSED (11/11)');
