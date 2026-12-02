import assert from 'node:assert/strict';
import {test} from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {AppRouterContext} from 'next/dist/shared/lib/app-router-context.shared-runtime.js';
import {OrdersListClient} from '../src/app/admin-comercial/pedidos/OrdersListClient.tsx';
const order = {id:'order',order_number:47,status:'pending',commercial_approval_status:'approved',total_amount:258700,created_at:'2026-12-02T14:16:14Z',accepted_at:'2026-11-30T15:00:00Z',sale_channel:'direct',clients:{name:'Fernanda',company_name:null},sellers:{full_name:'Tamara Diaz'}};
const render = orders => renderToStaticMarkup(React.createElement(AppRouterContext.Provider,{value:{}},React.createElement(OrdersListClient,{initialOrders:orders,initialDistributorSales:[],isAdmin:true})));
test('Sales displays the corrected acceptance date instead of the order creation date',()=>{
 const html=render([order]);
 assert.ok(html.includes('30/11/2026'));
 assert.ok(!html.includes('2/12/2026'));
 assert.ok(html.includes('258.700,00'));
});
test('Orders without an acceptance date retain their creation date',()=>{
 const html=render([{...order,accepted_at:null}]);
 assert.ok(html.includes('2/12/2026'));
});
test('Commercial dates remain in Argentina even around the UTC day boundary',()=>{
 const html=render([{...order,accepted_at:'2026-12-01T01:00:00Z'}]);
 assert.ok(html.includes('30/11/2026'));
});
