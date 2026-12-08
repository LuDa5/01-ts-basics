// src/main.ts

// const product = {
//   id: "p1",
//   name: "Wireless Mouse",
//   price: 25,
//   inStock: true,
// };

// console.log(product);

//////////////////////////////////////////////////////////////////////////////////////////////////////
/*
 * У фітнес-клубі кожен учасник має картку з тарифом і кількістю відвідувань,
 * що лишились. Опиши тип картки й перевір за ним дані.
 * 1. Опиши тип Member з полями id (рядок, тільки для читання), name і plan
 *    (рядки), visitsLeft (число) і необовʼязковим полем trainer (рядок).
 * 2. Задай тип Member константам anna і jack. Редактор покаже помилку в даних
 *    одного з учасників: виправ значення так, щоб воно відповідало типу.
 */

// type Member = {
//  readonly id: number;
//  name: string;
//  plan: string;
//  visitsLeft: number;
//  trainer?: string;
// }

// const anna: Member = {
//   id: "m1",
//   name: "Anna",
//   plan: "Premium",
//   visitsLeft: 12,
//   trainer: "Max",
// };

// const jack = {
//   id: "m2",
//   name: "Jack",
//   plan: "Basic",
//   visitsLeft: "8",
// };

// console.log(`${anna.name}: ${anna.plan}, visits left: ${anna.visitsLeft}`);
// console.log(`${jack.name}: ${jack.plan}, visits left: ${jack.visitsLeft}`);

////////////////////////////////////////////////////////////////////////////////////////////////////////
/*
 * У масиві flights — рейси однієї поїздки. Треба показати маршрут і порахувати,
 * скільки коштує вся поїздка.
 * 1. Опиши тип Flight з полями id, from і to (рядки) і price (число).
 * 2. Вкажи для flights тип масиву рейсів.
 * 3. Методом map збери маршрут: масив рядків у форматі "FROM → TO".
 *    Виведи його в консоль.
 * 4. Методом reduce порахуй суму цін усіх рейсів і виведи рядок
 *    "Total: SUM EUR".
 * У колбеках не пиши типи параметрів: TypeScript візьме їх з типу масиву.
 */

// const flights:Flight[] = [
//   { id: "fl101", from: "Warsaw", to: "Lisbon", price: 140 },
//   { id: "fl102", from: "Lisbon", to: "Madrid", price: 65 },
//   { id: "fl103", from: "Madrid", to: "Rome", price: 90 },
//   { id: "fl104", from: "Rome", to: "Warsaw", price: 120 },
// ];

// // Твій код тут
// type Flight = {
//   id: string;
//    from: string;
//     to: string;
//      price: number;
// }
// const route = flights.map((flight) => `${flight.from}-> ${flight.to}`);
//  console.log(route);

//  const titalPrice = flights.reduce((sum, flight) => sum + flight.price, 0);
//  console.log(`otal: ${titalPrice} EUR`);

////////////////////////////////////////////////////////////////////////////////////////////////////////////
/*
 * В інтернет-магазині в кожного замовлення є статус. Опиши статуси типом
 * і виведи замовлення в консоль.
 * 1. Опиши тип OrderStatus — union рядків "pending", "shipped", "delivered"
 *    і "cancelled".
 * 2. Опиши тип Order з полями id і product (рядки) і status (OrderStatus).
 *    Вкажи тип Order[] для масиву orders.
 * 3. Перебери orders методом forEach і виведи в консоль для кожного
 *    замовлення: скасованого ("cancelled") — "PRODUCT: refund",
 *    решти — "PRODUCT: STATUS".
//  */
// type OrderStatus =  "pending" | "shipped" | "delivered" | "cancelled";
// type Order = {
//   id: string;
//   product: string;
//   status: OrderStatus;
// }

// const orders: Order[] = [
//   { id: "o1", product: "Desk lamp", status: "pending" },
//   { id: "o2", product: "Wireless mouse", status: "shipped" },
//   { id: "o3", product: "Coffee grinder", status: "delivered" },
//   { id: "o4", product: "Yoga mat", status: "cancelled" },
// ];

// orders.forEach((order => {
//   if(order.status === "cancelled") {
//     console.log(`${order.product}: refund`);
//   } else
//      {console.log(`${order.product}: ${order.status}`);
//   }
// }))

//деструктуризація

// orders.forEach(({status, product})=> {
//   if(status === "cancelled") {
//     console.log(`${product}: refund`);
//   } else
//      {console.log(`${product}: ${status}`);
//   }
// })

//////////////////////////////////////////////////////////////////////////////////////////////////////////////
/*
 * Кавʼярня рахує замовлення за день. Функції нижче написані
 * без типів, і редактор підкреслює їхні параметри. Додай типи, щоб помилок
 * не лишилось.
 * 1. Опиши тип c для замовлень у todayOrders: id і drink — рядки,
 *    size — одне зі значень "S", "M" або "L", price — число.
 *    Задай цей тип масиву todayOrders.
 * 2. У getOrdersTotal вкажи тип параметра orders — масив Order.
 * 3. У serveOrders вкажи типи параметрів: orders — масив Order,
 *    onServe — колбек, який отримує одне замовлення і нічого не повертає.
 * 4. Наведи курсор на order у колбеку, який передають у serveOrders:
 *    тип Order TypeScript узяв з типу onServe.
 */

// Твій код тут
// type Order = {
//   id: string;
//   drink: string;
//   size: "M" | "S" | "L";
//   price: number;
// };

// const todayOrders: Order[] = [
//   { id: "o-101", drink: "Latte", size: "M", price: 85 },
//   { id: "o-102", drink: "Espresso", size: "S", price: 50 },
//   { id: "o-103", drink: "Cappuccino", size: "L", price: 95 },
// ];

// function getOrdersTotal(orders: Order[], discount = 0) {
//   const sum = orders.reduce((total, order) => total + order.price, 0);
//   return sum - (sum * discount) / 100;
// }

// function serveOrders(orders: Order[], onServe: (order: Order) => void) {
//   orders.forEach((order) => {
//     onServe(order);
//   });
// }

// serveOrders(todayOrders, (order) => {
//   console.log(`Ready ${order.id}: ${order.drink} (${order.size})`);
// });

// console.log(`Total: ${getOrdersTotal(todayOrders)} UAH`);
// console.log(`Total with card discount: ${getOrdersTotal(todayOrders, 10)} UAH`);

////////////////////////////////////////////////////////////////////////////////////////////
