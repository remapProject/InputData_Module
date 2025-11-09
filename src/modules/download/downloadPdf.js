import {PDFDocument, rgb, StandardFonts} from "pdf-lib";
import ApexCharts from "apexcharts";

import { jsPDF } from 'jspdf';
import {generateChart, generateChartsCategory, generateChartsCluster} from "@/modules/Charts.js";
import { getNameFile, styleFilePdf} from "@/modules/download/utils.js";
import {getListCollections} from "@/modules/listValues/ListsValues.js";
let pdf = new jsPDF();
const config = styleFilePdf();
const lineHeight = 15;

function resetPDF(){
    pdf=new jsPDF();
}

export async function generateValuePDF(dataValues){
    resetPDF();
    let y = config.y;
    //console.log('download')
    y = generatePageToValues(dataValues, config.x, y);

    pdf.save(getNameFile());
}
function generatePageToValues(data, x, y, indent = 0) {
    for (const key in data) {
        if (typeof data[key] === 'object') {
            if (indent === 0) {
                drawText(`${key}:`, x, y, { bold: true });
            } else if (indent === 1) {
                drawText(`${'  '.repeat(indent)}Cluster: ${key}`, x, y);
            } else if (indent === 2) {
                drawUnderlineText(`${'  '.repeat(indent)}${key}`, x, y);
            } else {
                drawText(`${'  '.repeat(indent)}${key}:`, x, y);
            }
            y += lineHeight;
            y = addPageIfNeeded(y);
            y = generatePageToValues(data[key], x, y, indent + 1);
        } else {
            drawText(`${'  '.repeat(indent)}${key}: ${data[key]}`, x, y);
            y += lineHeight;
            y = addPageIfNeeded(y);
        }
    }
    return y;
}

export async function generateGraphPDF(dataScore, dataCountRow){
    resetPDF();
    let y = config.y;
    addPageChart(await generateChartsCategory())
    addPageChart(await generateChartsCluster())
    pdf.addPage();
    y = generatePageToScoreGlobal(dataScore, config.x, y);
    y = generatePageToCountRow(dataCountRow, config.x, y);
    pdf.save(getNameFile());
}

function generatePageToScoreGlobal(data, x, y, indent = 0){
    for (const key in data) {
        if (typeof data[key] === 'object') {
            if (indent === 0) {
                drawText(`Topic`, x, y, { bold: true });
                y+=lineHeight;
                drawText(`${key}:`, x, y, { bold: true });
            } else if (indent === 1) {
                drawText(`${'  '.repeat(indent)}Cluster: ${key}`, x, y);
            } else if (indent === 2) {
                drawUnderlineText(`${'  '.repeat(indent)}${key}`, x, y);
            } else {
                drawText(`${'  '.repeat(indent)}${key}:`, x, y);
            }
            y += lineHeight;
            y = addPageIfNeeded(y);
            y = generatePageToScoreGlobal(data[key], x, y, indent + 1);
        } else {
            drawText(`${'  '.repeat(indent)}${key}: ${data[key]}`, x, y);
            y += lineHeight;
            y = addPageIfNeeded(y);
        }
    }
    return y;
}
function generatePageToCountRow(data, x, y, indent = 0){
    for (const key in data) {
        if (typeof data[key] === 'object') {
            if (indent === 0) {
                drawText(`Topic`, x, y, { bold: true });
                y+=lineHeight;
                drawText(`${key}:`, x, y, { bold: true });
            } else if (indent === 1) {
                drawText(`${'  '.repeat(indent)}Cluster: ${key}`, x, y);
            } else if (indent === 2) {
                drawUnderlineText(`${'  '.repeat(indent)}${key}`, x, y);
            } else {
                drawText(`${'  '.repeat(indent)}${key}:`, x, y);
            }
            y += lineHeight;
            y = addPageIfNeeded(y);
            y = generatePageToCountRow(data[key], x, y, indent + 1);
        } else {
            drawText(`${'  '.repeat(indent)}${key}: ${data[key]}`, x, y);
            y += lineHeight;
            y = addPageIfNeeded(y);
        }
    }
    return y;
}


export async function generateCollectionsPDF(){
    resetPDF();
    let y = config.y;
    //console.log('download')
    let data=getListCollections()
    //console.log(data)
    y = generatePageToCollections(data[1], config.x, y);
    y = generatePageToCollections(data[2], config.x, y);
    pdf.save(getNameFile());
}

function generatePageToCollections(data, x, y, indent=0){

    for (const key in data) {
        if (Array.isArray(data[key])) {
            drawUnderlineText(`${key}:`, x, y, { bold: true , maxWidth: 180 }, 'collection');
            y += lineHeight;

            data[key].forEach((item) => {
                //console.log('data',y)
                y=drawText(`• ${item}`, x + 10, y,  { maxWidth: 180 }); 
                y += lineHeight;
                y = addPageIfNeeded(y);
                //console.log('cada itera', y)
            });
        }
    }
    return y;
}
function addPageChart(list_chart){
    let y=config.y;
    let margin=25;
    //

    for (let i = 0; i < list_chart.length; i++) {
        pdf.addImage(list_chart[i], 'PNG', config.x, y);
        if(i==0){
            y+=120;
            addPageIfNeeded(y)
        }else{
            if(i==list_chart.length-1){break;}
            if (i%2!=0){
                pdf.addPage();
                y=config.y;
            }else{
                y+=120;
                addPageIfNeeded(y)
            }
        }
    }
}

function drawUnderlineText (text, x, y, options={}, type='') {
    //console.log('antes',y)
    y=drawText(text, x, y, { bold: true, maxWidth:options.maxWidth });
    const textWidth = pdf.getTextWidth(text);
    //console.log('des',y)

    if(type=='collection'){
        pdf.line(x, y - 5 + 1, x + textWidth, y - 5 + 1);
    }else{
        pdf.line(x, y + 1, x + textWidth, y + 1);
    }
    return y;
}

export function addPageIfNeeded (y) {
    if (y >= 280) {
        pdf.addPage();
        return config.y;
    } else {
        return y;
    }
}


function drawText (text, x, y, options = {}) {

    pdf.setFont(options.bold ? "helvetica" : "helvetica", options.bold ? "bold" : "normal");
    pdf.setFontSize(config.size);
    pdf.setTextColor(...config.color);
    if (options.maxWidth) {
        const lines = pdf.splitTextToSize(text, options.maxWidth);
        lines.forEach((line) => {
            //console.log(line, y)
            pdf.text(line, x, y);
            y += (lineHeight-10);
        });
    } else {
        pdf.text(text, x, y);
    }
    return y;
}

