/* Local PDF receipts, using only Canvas and Blob. No external libraries. */
const BEReceipts = (() => {
  function token(type) {
    const bytes = new Uint8Array(10);
    if (globalThis.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i=0;i<bytes.length;i++) bytes[i]=Math.floor(Math.random()*256);
    return 'BE-'+type+'-'+Array.from(bytes,b=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[b%36]).join('');
  }
  function download(title, reference, rows, note) {
    const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
    const c=canvas.getContext('2d'); const pages=[];
    const margin=92, right=1148;
    let y=0, pageNo=0;
    function header(){
      pageNo++;c.fillStyle='#f7f7f3';c.fillRect(0,0,1240,1754);c.fillStyle='#171d1c';c.fillRect(0,0,1240,275);
      c.fillStyle='#d8e5d2';c.font='27px Arial';c.fillText('BEYOND EARTH',margin,78);
      c.fillStyle='#ffffff';c.font='bold 54px Arial';c.fillText(title,margin,153);c.font='28px monospace';c.fillText(reference,margin,217);
      c.fillStyle='#444a45';c.font='23px Arial';c.fillText(new Date().toLocaleDateString(),margin,325);y=380;
    }
    function finish(){
      c.strokeStyle='#b7bdb7';c.beginPath();c.moveTo(margin,1604);c.lineTo(right,1604);c.stroke();c.fillStyle='#454b45';c.font='21px Arial';c.fillText('Beyond Earth · Night expeditions',margin,1650);c.textAlign='right';c.fillText(String(pageNo),right,1650);c.textAlign='left';
      const raw=atob(canvas.toDataURL('image/jpeg',.92).split(',')[1]);pages.push(Uint8Array.from(raw,ch=>ch.charCodeAt(0)));
    }
    function wrap(text,width,font){c.font=font;const lines=[];let line='';for(const word of String(text).split(/\s+/)){if(c.measureText((line?line+' ':'')+word).width>width && line){lines.push(line);line='';}for(const ch of (line?' ':'')+word){if(c.measureText(line+ch).width>width && line){lines.push(line);line='';}line+=ch;}}if(line)lines.push(line);return lines.length?lines:[''];}
    header();
    for(const [label,value] of rows){
      const labels=wrap(label,350,'bold 25px Arial'), values=wrap(value,640,'26px Arial');
      const h=Math.max(labels.length,values.length)*36+34;
      if(y+h>1540){finish();header();}
      if(label==='Total'){c.fillStyle='#e0e9df';c.fillRect(margin-15,y-14,right-margin+30,h);}
      c.fillStyle='#202623';c.font='bold 25px Arial';labels.forEach((line,i)=>c.fillText(line,margin,y+25+i*36));c.font='26px Arial';values.forEach((line,i)=>c.fillText(line,margin+390,y+25+i*36));
      y+=h;c.strokeStyle='#d4d8d2';c.beginPath();c.moveTo(margin,y-9);c.lineTo(right,y-9);c.stroke();
    }
    const noteLines=wrap(note,right-margin,'23px Arial');if(y+60+noteLines.length*34>1540){finish();header();}c.fillStyle='#535b54';c.font='23px Arial';noteLines.forEach((line,i)=>c.fillText(line,margin,y+42+i*34));finish();
    // PDF page/image/content objects, with byte-accurate cross-reference offsets.
    const enc=new TextEncoder(), chunks=[], offsets=[0];let length=0;
    function add(part){const bytes=typeof part==='string'?enc.encode(part):part;chunks.push(bytes);length+=bytes.length;}
    function obj(n,body){offsets[n]=length;add(n+' 0 obj\n');for(const part of body)add(part);add('\nendobj\n');}
    add('%PDF-1.4\n');obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>']);
    pages.forEach((jpeg,i)=>{const n=3+i*3;obj(n,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>']);obj(n+1,['<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n',jpeg,'\nendstream']);const content='q 595 0 0 842 0 0 cm /Im Do Q\n';obj(n+2,['<< /Length '+enc.encode(content).length+' >>\nstream\n'+content+'endstream']);});
    const xref=length;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
    const url=URL.createObjectURL(new Blob(chunks,{type:'application/pdf'}));const link=document.createElement('a');link.href=url;link.download=reference+'.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  return {token,download};
})();
