// for (let i = 0; i < ages.length; i++) {
// //     if (ages[i] >= 18) {
// //         console.log(`ผู้สมัครคนที่ ${i + 1} : สมัครได้`)
// //     } else {
// //         console.log(`ผู้สมัครคนที่ ${i + 1} : อายุไม่ถึงเกณฑ์`)
// //     }
// // }

// const ages = [17, 22, 15, 30, 19];

// let index = 1;

// for (const age of ages) {
//     if (age > 18) {
//         console.log(`ผู้สมัครคนที่ ${index}: สมัครได้`)
//     } else {
//         console.log(`ผู้สมัครคนที่ ${index}: อายุไม่ถึงเกณฑ์`)
//     }
//     index++;
// }

// const temperatures = [55, 78, 92, 60, 105];

// for (const temperature of temperatures) {
//     if (temperature > 90) {
//         console.log(`${temperature}°C : อุณหภูมิสูง`);
//     } else {
//         console.log(`${temperature}°C : ปกติ`);
//     }
// }

// const arrivalTimes = [8.15, 8.45, 9.10, 8.30, 9.25];

// let index = 1;

// for (const arrivalTime of arrivalTimes) {
//     if (arrivalTime < 9.00) {
//         console.log(`พนักงานคนที่ ${index}  : มาตรงเวลา`)
//     } else {
//         console.log(`พนักงานคนที่ ${index}  : มาสาย`)
//     }
//     index++;
// }

// const totals = [250, 800, 1200, 450, 1600];

// for (const total of totals) {
//     if (total >= 1000) {
//         console.log
//     } else {
//         console.log(`ลูกค้าซื้อ ${total}  : ไม่ได้รับส่วนลด`)
//     }
// }

// const daysLeft = [5, 0, -2, 3, -1];

// let index = 1;

// for (const daysLefts of daysLeft) {
//     if (daysLefts > 0) {
//         console.log(`งานที่ ${index} : เหลือ ${daysLefts} วัน`);
//     } else if (daysLefts === 0) {
//         console.log(`งานที่ ${index}  : ครบกำหนดส่ง `)
//     } else {
//         console.log(`งานที่ ${index}  : เลยกำหนดส่ง`)
//     }
//     index++;
// }

// const storageFree = [120, 40, 8, 250, 15];

// let index = 1;

// for (const storageFrees of storageFree) {
//     if (storageFrees <=20) {
//         console.log(`เครื่องที่ ${index} : พื้นที่ใกล้เต็ม`);
//     }  else {
//         console.log(`เครื่องที่ ${index} : พื้นที่เพียงพอ`)
//     }
//     index++;
//  

// **while loop

// เติม Stock จนถึงจำนวนขั้นต่ำ
// let stock = 3;
// วิธีคิด

// ถ้า stock ยังน้อยกว่า 10 ให้เติมทีละ 1

// เฉลย

// let stock = 3;

// while (stock < 10) {
//   stock++;
//   console.log(`เติมสินค้าแล้ว Stock = ${stock}`);
// }

// ตัวอย่าง while: โหลดข้อมูล API หลายหน้า

// สมมติ API ส่งข้อมูลมาเป็นหน้า ๆ และบอกว่ายังมีหน้าถัดไปหรือไม่

// let page = 1;
// let hasMore = true;

// while (hasMore) {
//   console.log(`กำลังโหลดข้อมูลหน้า ${page}`);

//   // จำลองว่า API มีทั้งหมด 3 หน้า
//   if (page === 3) {
//     hasMore = false;
//   }

//   page++;
// }

// ผลลัพธ์:

// กำลังโหลดข้อมูลหน้า 1
// กำลังโหลดข้อมูลหน้า 2
// กำลังโหลดข้อมูลหน้า 3

// แนวคิดนี้ใช้จริงกับ:

// ดึงสินค้า API ทีละหน้า
// ดึง Order หลายหน้า
// Import ข้อมูลจำนวนมาก
// Pagination ฝั่ง Backend

// ระบบประมวลผล Order ที่ค้างอยู่

// กำหนด:

// let pendingOrders = 5;

// โจทย์: ให้ใช้ while ประมวลผล Order ทีละรายการ จนไม่มี Order ค้าง = 0

// ตัวอย่าง:

// กำลังประมวลผล Order เหลือ 5 รายการ
// กำลังประมวลผล Order เหลือ 4 รายการ
// ...
// ประมวลผลครบแล้ว

// ใช้จริงกับ:

// Queue
// Background job
// ระบบส่งอีเมล
// ระบบส่ง LINE แจ้งเตือน

// let pendingOrders = 5;

// while (pendingOrders > 0) {
//     console.log(`กำลังประมวลผล Order เหลือ ${pendingOrders} รายการ`)
//     pendingOrders--;
// }

// ระบบ Upload ไฟล์จนเสร็จ

// กำหนด:

// let progress = 0;

// ในแต่ละรอบ Upload เพิ่ม 20%

// โจทย์: ให้ใช้ while ทำงานจน progress ถึง 100 

// ตัวอย่าง:

// Uploading 20%
// Uploading 40%
// Uploading 60%
// Uploading 80%
// Uploading 100%
// Upload complete

// ใช้จริงกับ:

// Progress bar
// Upload รูป
// Upload เอกสาร
// Import CSV

// let progress = 0;
// while (progress < 100) {
//     console.log(`Uploading ${progress}%`)
//     progress += 20;
// }


//** */ do-while

// Dashboard รอให้ยอดขายถึงเป้าหมาย

// กำหนด:

// let sales = 7000;
// const target = 10000;

// ให้ระบบรับ Order ใหม่อย่างน้อย 1 รายการ

// แต่ละ Order เพิ่มยอดขาย:

// sales += 1000;

// ทำต่อจนยอดขายถึงเป้าหมาย

// ผลลัพธ์:

// ยอดขายปัจจุบัน 8000 บาท
// ยอดขายปัจจุบัน 9000 บาท
// ยอดขายปัจจุบัน 10000 บาท
// ยอดขายถึงเป้าหมายแล้ว


// let sales = 7000;
// const target = 10000;

// do {
//   sales += 1000;

//   console.log(`ยอดขายปัจจุบัน ${sales} บาท`);

// } while (sales < target);

// console.log("ยอดขายถึงเป้าหมายแล้ว");

// วิธีคิดคือ รับ Order ใหม่ก่อน 1 ครั้ง แล้วค่อยดูว่ายอดถึงเป้าหมายหรือยัง