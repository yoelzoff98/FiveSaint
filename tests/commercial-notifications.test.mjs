import assert from 'node:assert/strict';
import {test} from 'node:test';
import {commercialNotificationMessage} from '../src/lib/commercial-notifications.ts';
test('Sale notifications use the final order amount instead of insert-time zero',()=>{
 const result=commercialNotificationMessage({message:'El vendedor Tamara Diaz convirtió el Pedido #51 (Cliente: Fernando Brea) por $0.00',orders:{total_amount:5632835}});
 assert.ok(result.includes('5.632.835,00'));
 assert.ok(!result.includes('$0.00'));
 assert.ok(result.includes('Pedido #51 (Cliente: Fernando Brea)'));
});
test('Unrelated notifications and unavailable orders retain their original text',()=>{
 assert.equal(commercialNotificationMessage({message:'Solicitud aceptada',orders:{total_amount:100}}),'Solicitud aceptada');
 assert.equal(commercialNotificationMessage({message:'Venta por $0.00',orders:null}),'Venta por $0.00');
 assert.ok(commercialNotificationMessage({message:'Venta por $0.00',orders:{total_amount:0}}).includes('0,00'));
});
