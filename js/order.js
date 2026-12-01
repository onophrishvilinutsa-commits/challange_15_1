const breadPrice = 2.5;
const cakePriceText = '4.75 ლარი';
const deliveryText = '3.5';

const breadText = prompt('რამდენი პური?');
const cakeText = prompt('რამდენი ნამცხვარი?');

const breads = Number(breadText);
const cakes = Number(cakeText);
const cakePrice = parseFloat(cakePriceText);
const delivery = Number(deliveryText);

const breadTotal = breads * breadPrice;
const cakeTotal = cakes * cakePrice;
const itemsCount = breads + cakes;
const total = breadTotal + cakeTotal + delivery;

console.log('ნივთები: ' + itemsCount);
console.log('პური: ' + breadTotal + ' ლარი');
console.log('ნამცხვარი: ' + cakeTotal + ' ლარი');
console.log('ჯამი: ' + total + ' ლარი');