import {enquiryServices} from '../../enquiry-fields';
const reply = (message,status)=>Response.json({ok: status === 200,message},{status});

export async function POST(request) {
  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;

  const reader = request.body?.getReader();
  if (!reader) return reply('Enter your enquiry details.',400);
  let payload = '';
  let size = 0;
  const decoder = new TextDecoder();
  for (;;) {
    const chunk = await reader.read().catch(()=>null);
    if (!chunk) return reply('The enquiry could not be read. Please try again.',400);
    const {done,value} = chunk;
    if (done) break;
    size += value.byteLength;
    if (size > 24000) {
      await reader.cancel().catch(()=>{});
      return reply('The enquiry is too long.',413);
    }
    payload += decoder.decode(value,{stream:true});
  }
  let input;
  try {input = JSON.parse(payload + decoder.decode());}
  catch {return reply('Enter your enquiry details.',400);}
  const fields = {name:160,email:254,company:200,website:400,brief:5000,budget:200,timeline:200};
  const data = {};
  for (const [key,max] of Object.entries(fields)) {
    const value = input?.[key] ?? '';
    if (typeof value !== 'string' || value.length > max) return reply('Check your enquiry details.',400);
    data[key] = value.trim();
  }
  if (!data.name || !data.brief || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reply('Enter your name, a valid email and a project brief.',400);
  if (!Array.isArray(input.services) || !input.services.length || input.services.length > enquiryServices.length || input.services.some(value=>!enquiryServices.includes(value))) return reply('Choose a service or select Not sure.',400);
  if (!endpoint) return reply('The enquiry form is temporarily unavailable. Please try again later.',503);
  try {
    const response = await fetch(endpoint,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json',...(process.env.ENQUIRY_WEBHOOK_TOKEN?{Authorization:'Bearer '+process.env.ENQUIRY_WEBHOOK_TOKEN}:{})},body:JSON.stringify({...data,services:[...new Set(input.services)]}),signal:AbortSignal.timeout(8000)});
    if(response.ok) return reply('Your enquiry has been received.',200);
  } catch {}
  return reply('Please try again in a moment.',502);
}
