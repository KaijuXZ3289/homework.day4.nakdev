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

const storageFree = [120, 40, 8, 250, 15];

let index = 1;

for (const storageFrees of storageFree) {
    if (storageFrees <=20) {
        console.log(`เครื่องที่ ${index} : พื้นที่ใกล้เต็ม`);
    }  else {
        console.log(`เครื่องที่ ${index} : พื้นที่เพียงพอ`)
    }
    index++;
}