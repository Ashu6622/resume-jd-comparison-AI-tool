import Tesseract from 'tesseract.js';


export async function extractTextImage(imageArray) {
  try {
    const textData = await Promise.all(
      imageArray.map(async (item) => {
        const { data: { text } } = await Tesseract.recognize(`./uploads/${item?.filename}`, 'eng');
        const cleanText = text.replace(/\s+/g, ' ').trim();
        return cleanText;
      })
    );
    return textData.join(' ');  
  } 
  catch (err) {
    console.error(err.message);
  }
}



