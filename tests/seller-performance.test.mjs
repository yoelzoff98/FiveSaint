import assert from 'node:assert/strict';
import {test} from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {SellerPerformanceClient} from '../src/app/admin-comercial/vendedores/[id]/SellerPerformanceClient.tsx';

const current = new Date().toISOString();
const previous = '2020-01-15T12:00:00-03:00';
const client = {name:'Cliente de prueba',company_name:null};
const order = {id:'accepted',client_id:'client',budget_id:'budget',order_number:51,total_amount:1000,status:'pending',sale_channel:'direct',commercial_approval_status:'approved',accepted_at:current,created_at:previous,clients:client};
const render = (orders, budgets=[]) => renderToStaticMarkup(React.createElement(SellerPerformanceClient, {
 seller:{id:'seller',full_name:'Vendedor'},budgets,orders,distributorSales:[],
}));

test('Acceptance this month counts an older quote and shows the order amount and commission',()=>{
 const html = render([order],[{id:'budget',client_id:'client',budget_number:12,status:'converted',total_amount:9000,created_at:previous,clients:client}]);
 assert.ok(html.includes('1 pedido(s) confirmado(s)'));
 assert.ok(html.includes('Pedido #51'));
 assert.ok(html.includes('1.000,00'));
 assert.ok(html.includes('50,00'));
 assert.ok(!html.includes('9.000,00'));
});

test('Partial orders are counted individually; cancelled, unapproved and distributor orders are excluded',()=>{
 const html = render([order,{...order,id:'partial',order_number:52,total_amount:500},
 {...order,id:'cancelled',status:'cancelled'},
 {...order,id:'pending',commercial_approval_status:'pending'},
 {...order,id:'distributor',sale_channel:'distributor'},
 {...order,id:'typed-distributor',order_type:'distributor_sale'},
 {...order,id:'last-month',accepted_at:previous,created_at:current}]);
 assert.ok(html.includes('2 pedido(s) confirmado(s)'));
 assert.ok(html.includes('1.500,00'));
 assert.ok(html.includes('75,00'));
});

test('Historical approved operations fall back to order creation, never quote creation',()=>{
 const html = render([{...order,accepted_at:null,commercial_approval_status:'legacy',created_at:current}]);
 assert.ok(html.includes('1 pedido(s) confirmado(s)'));
});
