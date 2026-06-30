
// Imports the exceljs library into the script so you have access to all the built-in functions needed to read, 
// manipulate, and write Excel files.
const Exceljs =require('exceljs')
// Imports the exceljs library into the script so you have access to all the built-in functions needed to read, 
// manipulate, and write Excel files.
async function writeExcelFile(searchvalue,replacetext,filepath) {
    const workbook=new Exceljs.Workbook()
    await workbook.xlsx.readFile(filepath)
    const worksheet=workbook.getWorksheet('excelsheet')

    const output=await readExcelFile(worksheet,searchvalue)

    const cell=worksheet.getCell(output.row,output.col)

    cell.value=replacetext
    await workbook.xlsx.writeFile(filepath)
    
}

async function readExcelFile(worksheet,searchvalue) {
    let output={row:-1,col:-1}

    worksheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,colNumber)=>{

        
        // console.log(cell.value)
        if(cell.value===searchvalue){
            console.log(`row ${rowNumber} cell ${colNumber} = ${cell.value}`);
            output.row=rowNumber
            output.col=colNumber

        }
    })
})
return output
}
writeExcelFile("admin","username","/Users/amritaajay/Desktop/excel read.xlsx")

// const Exceljs = require('exceljs');

// async function writeExcelFile(searchvalue, replacetext, filepath) {
//     const workbook = new Exceljs.Workbook();
//     await workbook.xlsx.readFile(filepath);
    
//     // Grabs the first sheet if 'excelsheet' doesn't explicitly match your sheet name
//     const worksheet = workbook.getWorksheet('excelsheet') || workbook.worksheets[0];

//     const output = readExcelFile(worksheet, searchvalue);

//     if (output.row !== -1 && output.col !== -1) {
//         const cell = worksheet.getCell(output.row, output.col);
//         cell.value = replacetext;
        
//         await workbook.xlsx.writeFile(filepath);
//         console.log(`Successfully replaced "${searchvalue}" with "${replacetext}"!`);
//     } else {
//         console.log(`Value "${searchvalue}" not found in the Excel sheet.`);
//     }
// }

// // Removed 'async' from here because exceljs row/cell iteration is synchronous data reading
// function readExcelFile(worksheet, searchvalue) {
//     let output = { row: -1, col: -1 };

//     // Using a standard manual loop ensures 'output' is fully populated before returning
//     worksheet.eachRow((row, rowNumber) => {
//         row.eachCell((cell, colNumber) => {
//             // cell.value can sometimes be an object (like a formula or hyperlink), 
//             // so we handle both direct values and rich text objects safely
//             const cellValue = cell.value && cell.value.text ? cell.value.text : cell.value;

//             if (cellValue === searchvalue) {
//                 console.log(`Found match: row ${rowNumber} cell ${colNumber} = ${cellValue}`);
//                 output.row = rowNumber;
//                 output.col = colNumber;
//             }
//         });
//     });

//     return output;
// }

// // Executing the function with your corrected Mac file path
// writeExcelFile("admin", "username", "/Users/amritaajay/Desktop/excel read.xlsx");