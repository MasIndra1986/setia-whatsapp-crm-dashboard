function validateData(data) {
  const errors = [];
  if (!data || !Array.isArray(data.orders)) errors.push('orders must be an array');
  if (!data || !Array.isArray(data.funnel)) errors.push('funnel must be an array');
  if (!data || !Array.isArray(data.followUps)) errors.push('followUps must be an array');
  if (errors.length) return errors;
  const allowed = new Set(['new','in_progress','waiting_client','delivered']);
  const ids = new Set();
  for (const o of data.orders) {
    if (!o.id || ids.has(o.id)) errors.push(`duplicate or missing order id: ${o.id}`);
    ids.add(o.id);
    if (!allowed.has(o.status)) errors.push(`invalid status: ${o.status}`);
    if (!(o.valueUsd >= 0)) errors.push(`invalid value: ${o.id}`);
  }
  for (let i = 1; i < data.funnel.length; i++) {
    if (data.funnel[i].count > data.funnel[i-1].count) errors.push('funnel counts must not increase');
  }
  return errors;
}
function computeMetrics(data) {
  const open = data.orders.filter(o => o.status !== 'delivered');
  const pipelineUsd = open.reduce((s,o)=>s+o.valueUsd,0);
  const deliveredUsd = data.orders.filter(o=>o.status==='delivered').reduce((s,o)=>s+o.valueUsd,0);
  const visits = data.funnel[0]?.count || 0;
  const paid = data.funnel[data.funnel.length-1]?.count || 0;
  return {
    totalOrders: data.orders.length,
    openOrders: open.length,
    pipelineUsd,
    deliveredUsd,
    visitToPaidPct: visits ? Math.round((paid/visits)*1000)/10 : 0,
    followUps: data.followUps.length
  };
}
module.exports = { validateData, computeMetrics };
