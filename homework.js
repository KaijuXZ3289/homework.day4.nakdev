// ข้อ 1: แสดงรายการสินค้า

// ให้แสดงผล:
// สินค้า 1: เสื้อ
// สินค้า 2: กางเกง
// สินค้า 3: รองเท้า
// สินค้า 4: กระเป๋า

// const products = ["เสื้อ", "กางเกง", "รองเท้า", "กระเป๋า"];

// let index = 1;

// for ( const product of products ) {
//     console.log(`สินค้าชิ้นที่ ${index}: ${product}`)
//     index++;
// }

// ข้อ 2: รวมยอดขายประจำสัปดาห์
// ให้คำนวณยอดขายรวมทั้งหมด และแสดง:
// ยอดขายรวม 21800 บาท

// let totalSales = 0;

// const sales = [3500, 4200, 2800, 5100, 6200];

// for (let i = 0; i < sales.length; i++) {
//   totalSales += sales[i];
// }

// console.log(`ยอดขายรวม ${totalSales} บาท`);

// ข้อ 3: ตรวจสอบสถานะพนักงาน
// ให้แสดง:
// Ann : ทำงานอยู่
// Bank : พ้นสภาพ
// John : ทำงานอยู่

// const employees = [
//   { name: "Ann", active: true },
//   { name: "Bank", active: false },
//   { name: "John", active: true }
// ];

// for (const salary of employees) {
//     if ([employees].active === true) {
//         console.log(`${salary.name}: ทำงานอยู่`)
//     } else {
//         console.log(`${salary.name}: พ้นสภาพ`)
//     }
// }

// ข้อ 4: Upload ไฟล์จนเสร็จ
// ในแต่ละรอบ Upload เพิ่ม 20%
// ให้แสดง:
// Upload 20%
// Upload 40%
// Upload 60%
// Upload 80%
// Upload 100%
// Upload complete

// let progress = 0;

// while (progress < 120) {
//     console.log(`Upload ${progress}%`)
//     progress += 20;
// }
// console.log(`Upload complete`)

// ข้อ 5: ชำระหนี้จนหมด

// ทุกเดือนจ่าย 1000 บาท
// ให้แสดง:
// เหลือหนี้ 4000 บาท
// เหลือหนี้ 3000 บาท
// ...
// เหลือหนี้ 0 บาท
// ชำระหนี้ครบแล้ว
// ให้คิดก่อนว่าเงื่อนไขของ while ควรเป็นอะไร

// let debt = 5000;

// while (debt > -1000) {
//     console.log(`เหลือหนี้ ${debt}`)
//     debt -= 1000;
// }

// ข้อ 6: ส่ง Notification เป็นชุด
// ระบบส่งครั้งละ 50 คน
// ให้ทำจนส่งครบ
// ผลลัพธ์ประมาณ:
// ส่งแล้ว 50 คน เหลือ 150 คน
// ส่งแล้ว 50 คน เหลือ 100 คน
// ...
// ส่งครบแล้ว

// let remainingUsers = 200;

// while (remainingUsers > -50) {
//     console.log(`ส่งแล้ว 50 คน เหลือ ${remainingUsers}`)
//     remainingUsers -= 50;
// }
// console.log(`ส่งครบแล้ว`)

// ** ข้อ 7: Retry Login
// ให้ระบบลอง Login ได้ไม่เกิน 3 ครั้ง
// เงื่อนไขที่ต้องคิดมี 2 อย่าง:
// ยัง Login ไม่สำเร็จ
// และ
// ยังลองไม่ครบ 3 ครั้ง
// ให้ผู้เรียนลองเขียนเงื่อนไข while เอง

// let attempts = 0;
// let loggedIn = false;
// const maxAttempts = 3;

// ** ข้อ 8: ตรวจ PIN
// ระบบต้องตรวจ PIN อย่างน้อย 1 ครั้ง
// ถ้ายังไม่ถูกต้อง ให้ลองใหม่จนถูก

// let pin = "0000";
// const correctPin = "1234";

// ** ข้อ 9: ตรวจสอบ Payment
// ระบบต้องตรวจสถานะ Payment อย่างน้อย 1 ครั้ง
// กำหนดว่าเมื่อเช็กครบ 3 ครั้ง ให้เปลี่ยนเป็น:
// paymentStatus = "paid";
// ผลลัพธ์:
// ตรวจครั้งที่ 1 : pending
// ตรวจครั้งที่ 2 : pending
// ตรวจครั้งที่ 3 : paid
// ชำระเงินสำเร็จ

// let paymentStatus = "pending";
// let checkCount = 0;

// ** ข้อ 10: เชื่อมต่อ API
// ระบบต้องลองเรียก API อย่างน้อย 1 ครั้ง
// กำหนดให้สำเร็จในครั้งที่ 3
// ผลลัพธ์:
// เรียก API ครั้งที่ 1
// เรียก API ครั้งที่ 2
// เรียก API ครั้งที่ 3
// เชื่อมต่อสำเร็จ

// let success = false;
// let attempts = 0;