import { useState } from "react";

const C = {
  coral:"#F0875A",coralLight:"#FDF0EB",coralDark:"#C05A2A",
  ink:"#1A1A1A",stone:"#6B6B6B",mist:"#EFF2F3",mistDark:"#FAFBFC",
  white:"#FFFFFF",border:"#E8E8E8",
  green:"#1A7A4A",greenLight:"#E8F5EE",
  red:"#C0292A",redLight:"#FEE8E8",
  warn:"#F5A623",warnLight:"#FFF8ED",
  blue:"#0066CC",
};

const S = {
  wrap:{fontFamily:"'Noto Sans Thai','Poppins',sans-serif",background:"#E0E0E0",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",padding:"24px 16px 48px"},
  phone:{width:375,background:C.mistDark,borderRadius:40,boxShadow:"0 32px 80px rgba(0,0,0,.18),0 0 0 10px #1A1A1A",overflow:"hidden",minHeight:720,display:"flex",flexDirection:"column"},
  sb:{height:44,background:C.ink,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",flexShrink:0},
  ab:{height:52,background:C.ink,display:"flex",alignItems:"center",padding:"0 16px",gap:10,flexShrink:0},
  abt:{fontSize:16,fontWeight:600,color:C.white,flex:1,textAlign:"center"},
  body:{padding:"14px",display:"flex",flexDirection:"column",gap:10,flex:1,overflowY:"auto"},
  card:{background:C.white,borderRadius:16,padding:"13px 15px",border:`1px solid ${C.border}`,boxShadow:"0 1px 6px rgba(0,0,0,.04)"},
  bp:(bg)=>({height:48,background:bg||C.coral,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",width:"100%",border:"none"}),
  bpt:{fontSize:15,fontWeight:600,color:C.white},
  bs:{height:44,background:C.white,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",border:`1px solid ${C.border}`,width:"100%"},
  bst:{fontSize:14,color:C.stone},
  bdg:(bg,col)=>({display:"inline-block",fontSize:11,fontWeight:600,padding:"3px 9px",borderRadius:999,background:bg,color:col}),
  lbl:{fontSize:11,fontWeight:600,color:C.stone,letterSpacing:".04em",marginBottom:5},
  h:{fontSize:15,fontWeight:600,color:C.ink,lineHeight:1.3},
  p:{fontSize:13,color:C.stone,lineHeight:1.5},
  div:{height:1,background:C.border,margin:"8px 0"},
  bn:{height:72,background:C.white,borderTop:`1px solid ${C.border}`,display:"flex",alignItems:"flex-start",justifyContent:"space-around",padding:"8px 0 0",flexShrink:0},
};

const ni=(a)=>({display:"flex",flexDirection:"column",alignItems:"center",gap:3,cursor:"pointer",opacity:a?1:.4});
const nd=(a)=>({width:20,height:3,borderRadius:2,background:a?C.coral:C.border});
const nt=(a)=>({fontSize:10,color:a?C.coral:C.stone,fontWeight:a?600:400});

const F={
  LOGIN:"login",HOME:"home",
  EMG:"emg",FT:"ft",FORM:"form",STS:"sts",
  HIST:"hist",TREAT:"treat",MED:"med",
  FIND:"find",CLINIC:"clinic",FIND2:"find2",
  RIGHTS:"rights",RIGHTS2:"rights2",
  APPT:"appt",APPT2:"appt2",
  PROFILE:"profile",
};

function SBar(){
  return <div style={S.sb}><span style={{fontSize:13,fontWeight:600,color:C.white}}>16:06</span><div style={{display:"flex",gap:4,alignItems:"center"}}>{[0,1,2].map(i=><div key={i} style={{width:4,height:4,borderRadius:"50%",background:"rgba(255,255,255,.7)"}}/>)}<span style={{fontSize:11,color:"rgba(255,255,255,.8)",marginLeft:4}}>100%</span></div></div>;
}
function ABar({title,onBack}){
  return <div style={S.ab}>{onBack&&<div onClick={onBack} style={{cursor:"pointer",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{width:8,height:8,borderLeft:"2px solid #fff",borderBottom:"2px solid #fff",transform:"rotate(45deg)",marginLeft:4}}/></div>}<div style={S.abt}>{title}</div>{onBack&&<div style={{width:32}}/>}</div>;
}
function BNav({active,go}){
  const tabs=[{id:"home",l:"หน้าหลัก",i:"🏠"},{id:"svc",l:"บริการ",i:"⚕️"},{id:"appt",l:"วันนัด",i:"📅"},{id:"med",l:"ยา",i:"💊"},{id:"me",l:"ฉัน",i:"👤"}];
  const nav={home:F.HOME,svc:F.FIND,appt:F.APPT,med:F.MED,me:F.PROFILE};
  return <div style={S.bn}>{tabs.map(t=><div key={t.id} style={ni(active===t.id)} onClick={()=>go&&go(nav[t.id])}><div style={nd(active===t.id)}/><span style={{fontSize:16}}>{t.i}</span><span style={nt(active===t.id)}>{t.l}</span></div>)}</div>;
}
function Chip({label,active,onClick}){
  return <div onClick={onClick} style={{height:28,borderRadius:14,padding:"0 12px",display:"flex",alignItems:"center",cursor:"pointer",fontSize:12,fontWeight:600,background:active?C.coral:C.white,color:active?C.white:C.stone,border:active?"none":`1px solid ${C.border}`}}>{label}</div>;
}

/* ── LOGIN ── */
function Login({go}){
  return <>
    <SBar/>
    <div style={{flex:1,padding:"28px 20px",display:"flex",flexDirection:"column",gap:14,overflowY:"auto"}}>
      <div style={{textAlign:"center",marginBottom:4}}>
        <div style={{width:68,height:68,borderRadius:18,background:C.blue,margin:"0 auto 10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30}}>⚕️</div>
        <div style={{fontSize:20,fontWeight:700,color:C.ink}}>สปสช.</div>
        <div style={{fontSize:12,color:C.stone}}>สำนักงานหลักประกันสุขภาพแห่งชาติ</div>
      </div>
      <div style={S.card}>
        <div style={{fontSize:13,fontWeight:600,color:C.ink,marginBottom:12}}>เข้าสู่ระบบด้วยบัตรประชาชน</div>
        {[["👤","เลขบัตรประชาชน","1 1037 00960 635"],["🔒","รหัสผ่าน","••••••••"]].map(([ic,lab,val])=>(
          <div key={lab} style={{marginBottom:10}}>
            <div style={S.lbl}>{lab}</div>
            <div style={{height:44,background:C.mistDark,border:`1px solid ${C.border}`,borderRadius:10,display:"flex",alignItems:"center",padding:"0 12px",gap:8}}>
              <span style={{fontSize:16}}>{ic}</span><span style={{fontSize:13,color:C.stone}}>{val}</span>
            </div>
          </div>
        ))}
        <div onClick={()=>go(F.HOME)} style={S.bp()}><span style={S.bpt}>เข้าสู่ระบบ</span></div>
        <div style={{textAlign:"center",marginTop:8,fontSize:12,color:C.coral,cursor:"pointer"}}>ลืมรหัสผ่าน?</div>
      </div>
      <div style={S.bp(C.blue)}><span style={S.bpt}>🇹🇭 เข้าสู่ระบบด้วย ThaiID</span></div>
      <div style={{textAlign:"center",fontSize:12,color:C.stone}}>ยังไม่มีบัญชี? <span style={{color:C.coral,cursor:"pointer",fontWeight:600}}>สมัครใช้งาน</span></div>
    </div>
  </>;
}

/* ── HOME ── */
function Home({go}){
  return <>
    <SBar/><ABar title="สปสช."/>
    <div style={S.body}>
      {/* สิทธิ์ card */}
      <div style={{...S.card,borderLeft:`3px solid ${C.coral}`,borderRadius:"0 16px 16px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
          <span style={{fontSize:11,fontWeight:600,color:C.coral}}>สิทธิ์ของคุณ</span>
          <span style={S.bdg(C.greenLight,C.green)}>ใช้งานได้ ●</span>
        </div>
        <div style={S.h}>รพ.รวมใจประชารักษ์</div>
        <div style={S.p}>ประกันสังคม · ใช้งานได้</div>
      </div>
      <div style={{...S.lbl,marginBottom:2}}>ต้องการทำอะไร?</div>
      {/* buttons — ตาม Figma: emergency=outline, ประวัติ=coral filled, ค้นหา=outline, สิทธิ์=outline */}
      <div onClick={()=>go(F.EMG)} style={{...S.bs,justifyContent:"flex-start",padding:"0 16px",gap:10}}>
        <span style={{fontSize:18}}>🚨</span><span style={{fontSize:14,fontWeight:500,color:C.ink}}>ต้องการรักษาด่วน</span>
      </div>
      <div onClick={()=>go(F.HIST)} style={{...S.bp(),justifyContent:"flex-start",padding:"0 16px",gap:10}}>
        <span style={{fontSize:18}}>📋</span><span style={S.bpt}>ดูประวัติการรักษา</span>
      </div>
      <div onClick={()=>go(F.FIND)} style={{...S.bs,justifyContent:"flex-start",padding:"0 16px",gap:10}}>
        <span style={{fontSize:18}}>🔍</span><span style={S.bst}>ค้นหาหน่วยบริการ</span>
      </div>
      <div onClick={()=>go(F.RIGHTS)} style={{...S.bs,justifyContent:"flex-start",padding:"0 16px",gap:10}}>
        <span style={{fontSize:18}}>🛡️</span><span style={S.bst}>ดูสิทธิ์การรักษา</span>
      </div>
    </div>
    <BNav active="home" go={go}/>
  </>;
}

/* ── HISTORY ── */
function History({go}){
  return <>
    <SBar/><ABar title="ประวัติการรักษา" onBack={()=>go(F.HOME)}/>
    <div style={S.body}>
      {/* สิทธิ์ปัจจุบัน */}
      <div style={{...S.card,borderLeft:`3px solid ${C.coral}`,borderRadius:"0 16px 16px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
          <div>
            <div style={{...S.lbl,marginBottom:2}}>สิทธิ์ปัจจุบัน</div>
            <div style={S.h}>ประกันสังคม · รพ.รวมใจประชารักษ์</div>
          </div>
          <span style={S.bdg(C.greenLight,C.green)}>ใช้งานได้</span>
        </div>
        <div style={S.div}/>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <div><div style={S.p}>วงเงินรักษาปีนี้</div><div style={{fontSize:16,fontWeight:700,color:C.ink}}>฿ 0 / 20,000</div></div>
          <div style={{textAlign:"right"}}><div style={S.p}>สิทธิ์ทำฟัน</div><div style={{fontSize:15,fontWeight:700,color:C.coral}}>฿ 900 คงเหลือ</div></div>
        </div>
      </div>
      {/* stats */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {[[3,"ครั้งที่รักษา","ปีนี้",C.coral],[4,"ยาที่ได้รับ","รวมทั้งหมด",C.ink]].map(([num,label,sub,col])=>(
          <div key={label} style={{...S.card,textAlign:"center",padding:"12px 8px"}}>
            <div style={{fontSize:26,fontWeight:700,color:col}}>{num}</div>
            <div style={{fontSize:12,color:C.stone}}>{label}</div>
            <div style={{fontSize:11,color:C.stone}}>{sub}</div>
          </div>
        ))}
      </div>
      {/* visit list */}
      <div style={S.lbl}>การเข้ารับบริการล่าสุด</div>
      {[
        {t:"ตรวจเลือด + พบแพทย์",s:"รพ.รวมใจฯ",d:"ก.พ. 2568",active:true},
        {t:"รับยา Amlodipine 5mg · 30 เม็ด",s:"รพ.รวมใจฯ · จ.ก.พ.ฯ ที่มีปัญหาก่อน",d:"ก.พ. 2568",active:false},
        {t:"วัคซีนไข้หวัดใหญ่",s:"ใช้สิทธิ์ฟรี",d:"ต.ค. 2567",active:false},
      ].map((v,i)=>(
        <div key={i} style={{...S.card,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start"}}>
          <div style={{width:9,height:9,borderRadius:"50%",background:v.active?C.coral:C.border,marginTop:5,flexShrink:0}}/>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{v.t}</div>
            <div style={{fontSize:12,color:C.stone}}>{v.s}</div>
            <div style={{fontSize:11,color:C.stone,marginTop:1}}>{v.d}</div>
          </div>
          <span style={S.bdg(C.greenLight,C.green)}>เสร็จ</span>
        </div>
      ))}
      <div style={{display:"flex",gap:8}}>
        <div onClick={()=>go(F.TREAT)} style={{...S.bp(),flex:1,height:40}}><span style={{...S.bpt,fontSize:13}}>การเข้ารับบริการ</span></div>
        <div onClick={()=>go(F.MED)} style={{...S.bs,flex:1,height:40}}><span style={{...S.bst,fontSize:13}}>ยาที่ได้รับ</span></div>
      </div>
    </div>
    <BNav active="home" go={go}/>
  </>;
}

/* ── TREATMENT ── */
function Treatment({go}){
  const [tab,setTab]=useState("2568");
  const data={
    "2568":[
      {t:"ตรวจเลือด + พบแพทย์",s:"แพทย์: นพ.สมชาย · ผลปกติ",d:"05 มี.ค.",active:true},
      {t:"รับยา Amlodipine 5mg · 30 เม็ด",s:"รพ.รวมใจฯ",d:"18 ก.พ.",active:false},
      {t:"วัดความดันโลหิต",s:"130/85 mmHg",d:"18 ก.พ.",active:false},
    ],
    "2567":[{t:"วัคซีนไข้หวัดใหญ่",s:"ใช้สิทธิ์ฟรี",d:"ต.ค. 67",active:false}],
    "2566":[],
  };
  return <>
    <SBar/><ABar title="การเข้ารับบริการ" onBack={()=>go(F.HIST)}/>
    <div style={S.body}>
      <div style={{display:"flex",gap:6}}>
        {["2568","2567","2566"].map(y=><Chip key={y} label={y} active={tab===y} onClick={()=>setTab(y)}/>)}
      </div>
      {data[tab].length===0
        ?<div style={{...S.card,textAlign:"center",padding:"32px",color:C.stone,fontSize:13}}>ไม่พบรายการในปี {tab}</div>
        :data[tab].map((v,i)=>(
          <div key={i} style={{...S.card,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start"}}>
            <div style={{width:9,height:9,borderRadius:"50%",background:v.active?C.coral:C.border,marginTop:5,flexShrink:0}}/>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{v.t}</div>
              <div style={{fontSize:12,color:C.stone}}>{v.s}</div>
              <div style={{fontSize:11,color:C.stone,marginTop:1}}>{v.d}</div>
            </div>
            <span style={S.bdg(C.greenLight,C.green)}>เสร็จ</span>
          </div>
        ))
      }
    </div>
    <BNav active="home" go={go}/>
  </>;
}

/* ── MEDICAL (ยาที่ได้รับ) ── */
function Medical({go}){
  return <>
    <SBar/><ABar title="ยาที่ได้รับ" onBack={()=>go(F.HOME)}/>
    <div style={S.body}>
      <div style={S.lbl}>ยาปัจจุบัน</div>
      {[
        {name:"Amlodipine 5mg",sub:"วัน 1 เม็ด หลังอาหารเช้า",days:"18 วัน",warn:false},
        {name:"Aspirin 81mg",sub:"วัน 1 เม็ด หลังอาหาร",days:"18 วัน",warn:false},
        {name:"Metformin 500mg",sub:"วันละ 2 เม็ด เช้า-เย็น",days:"18 วัน",warn:false},
      ].map((m,i)=>(
        <div key={i} style={{...S.card,padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:10,background:C.coralLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>💊</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{m.name}</div>
            <div style={{fontSize:12,color:C.stone}}>{m.sub}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:13,fontWeight:600,color:C.green}}>{m.days}</div>
            <div style={{fontSize:10,color:C.stone}}>เหลือ</div>
          </div>
        </div>
      ))}
      {/* alert card — ตาม Figma */}
      <div style={{...S.card,background:C.coralLight,border:`1px solid ${C.coral}44`,padding:"10px 14px"}}>
        <div style={{fontSize:13,fontWeight:600,color:C.coralDark}}>บัตรครั้งต่อไป พ.ค. 68</div>
        <div style={{fontSize:12,color:C.stone,marginTop:2}}>แจ้งแพทย์ขอใบสั่งยาต่อในวันนัดหมาย</div>
      </div>
      <div style={S.lbl}>ประวัติยา</div>
      <div style={{...S.card,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,opacity:.6}}>
        <div style={{width:36,height:36,borderRadius:10,background:C.mist,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>💊</div>
        <div style={{flex:1}}>
          <div style={{fontSize:13,fontWeight:600,color:C.stone}}>Paracetamol 500mg</div>
          <div style={{fontSize:12,color:C.stone}}>รับ ก.พ. 68 · 5 เม็ด</div>
        </div>
        <span style={S.bdg(C.mist,C.stone)}>หมดแล้ว</span>
      </div>
    </div>
    <BNav active="med" go={go}/>
  </>;
}

/* ── FIND CLINIC ── */
function Find({go}){
  const [chips,setChips]=useState({near:true,open:false,rights:false,dental:false});
  const toggle=(k)=>setChips(c=>({...c,[k]:!c[k]}));
  return <>
    <SBar/><ABar title="ค้นหาหน่วยบริการ" onBack={()=>go(F.HOME)}/>
    <div style={S.body}>
      <div style={{display:"flex",gap:8}}>
        <div style={{flex:1,height:40,background:C.white,border:`1px solid ${C.border}`,borderRadius:20,display:"flex",alignItems:"center",padding:"0 12px",gap:6}}>
          <span style={{fontSize:14}}>🔍</span><span style={{fontSize:13,color:C.stone}}>ชื่อคลินิก หรือ บริการ</span>
        </div>
        <div style={{height:40,background:C.coral,borderRadius:20,padding:"0 14px",display:"flex",alignItems:"center",cursor:"pointer"}}>
          <span style={{fontSize:13,fontWeight:600,color:C.white}}>ค้นหา</span>
        </div>
      </div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        <Chip label="ใกล้ฉัน"   active={chips.near}   onClick={()=>toggle("near")}/>
        <Chip label="เปิดอยู่"  active={chips.open}   onClick={()=>toggle("open")}/>
        <Chip label="ในสิทธิ์"  active={chips.rights} onClick={()=>toggle("rights")}/>
        <Chip label="ทันตกรรม"  active={chips.dental} onClick={()=>toggle("dental")}/>
      </div>
      {/* mini map */}
      <div style={{height:100,background:"#c8dbb0",borderRadius:14,position:"relative",overflow:"hidden",border:`1px solid ${C.border}`}}>
        <div style={{position:"absolute",top:"38%",left:"28%",width:14,height:14,borderRadius:"50% 50% 50% 0",background:C.coral,border:"2px solid #fff",transform:"rotate(-45deg)"}}/>
        {[[55,18],[72,52],[18,62]].map(([l,t],i)=>(
          <div key={i} style={{position:"absolute",top:`${t}%`,left:`${l}%`,width:10,height:10,borderRadius:"50% 50% 50% 0",background:C.stone,border:"1.5px solid #fff",transform:"rotate(-45deg)",opacity:.65}}/>
        ))}
        <div style={{position:"absolute",bottom:6,right:10,fontSize:10,color:C.stone}}>แตะเพื่อขยาย</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={S.p}>พบ 12 หน่วยบริการ ใกล้คุณ</div>
        <span style={S.bdg(C.mist,C.stone)}>เรียงตามระยะทาง</span>
      </div>
      {[
        {n:1,name:"คลินิกทันตกรรมเมคยูสมายล์",type:"เอกชน",open:true,time:"ถึง 20:00",dist:"0.92 กม."},
        {n:2,name:"รักษ์ลาซาลคลินิกเวชกรรม",type:"เอกชน",open:true,time:"ถึง 16:00",dist:"0.96 กม."},
        {n:3,name:"มิตรมวลชนสหคลินิก",type:"เอกชน",open:false,time:"เปิด 09:00",dist:"1.03 กม."},
      ].map(c=>(
        <div key={c.n} onClick={()=>go(F.CLINIC)} style={{...S.card,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start",cursor:"pointer"}}>
          <div style={{width:24,height:24,borderRadius:12,background:C.coralLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:C.coral,flexShrink:0,marginTop:2}}>{c.n}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{c.name}</div>
            <div style={{fontSize:12,color:C.stone}}>{c.type}</div>
            <div style={{display:"flex",alignItems:"center",gap:5,marginTop:3}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:c.open?C.green:C.red}}/>
              <span style={{fontSize:12,color:c.open?C.green:C.red}}>{c.open?"เปิดอยู่":"ปิดแล้ว"} · {c.time}</span>
            </div>
          </div>
          <div style={{fontSize:12,fontWeight:600,color:C.coral,whiteSpace:"nowrap"}}>{c.dist}</div>
        </div>
      ))}
    </div>
    <BNav active="svc" go={go}/>
  </>;
}

/* ── CLINIC DETAIL ── */
function Clinic({go}){
  return <>
    <SBar/><ABar title="รักษ์ลาซาลคลินิก" onBack={()=>go(F.FIND)}/>
    <div style={S.body}>
      <div style={{...S.card,borderLeft:`3px solid ${C.coral}`,borderRadius:"0 16px 16px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={S.h}>รักษ์ลาซาลคลินิกเวชกรรม</div>
            <div style={S.p}>เอกชน · รหัส 42221</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:4}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:C.green}}/>
            <span style={S.bdg(C.greenLight,C.green)}>เปิดอยู่</span>
          </div>
        </div>
      </div>
      {[
        ["📍","ที่อยู่","บางนาใต้ เขตบางนา กทม."],
        ["🕐","เวลาทำการ","จ–ศ 09:00–16:00 น."],
        ["📞","โทรศัพท์","021-015-425"],
        ["🚗","ระยะทาง","0.96 กม. จากตำแหน่งคุณ"],
      ].map(([ic,lab,val])=>(
        <div key={lab} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"6px 2px",borderBottom:`1px solid ${C.mist}`}}>
          <div style={{width:32,height:32,borderRadius:8,background:C.mist,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{ic}</div>
          <div><div style={{fontSize:11,color:C.stone}}>{lab}</div><div style={{fontSize:13,fontWeight:500,color:C.ink}}>{val}</div></div>
        </div>
      ))}
      <div style={S.lbl}>บริการที่มีในคลินิกนี้</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
        {["สูติ-นรีเวชกรรม","มะเร็ง","HIV","จิตเวช","โควิด"].map(sv=>(
          <div key={sv} style={{fontSize:12,padding:"5px 10px",borderRadius:8,background:C.mist,color:C.ink}}>{sv}</div>
        ))}
      </div>
      <div style={S.bp()}><span style={S.bpt}>โทรนัดหมาย · 1 tap</span></div>
      <div style={S.bs}><span style={S.bst}>นำทางไป Google Maps</span></div>
    </div>
    <BNav active="svc" go={go}/>
  </>;
}

/* ── FIND2 (in-rights) ── */
function Find2({go}){
  return <>
    <SBar/><ABar title="ค้นหาหน่วยบริการ" onBack={()=>go(F.RIGHTS2)}/>
    <div style={S.body}>
      <div style={{display:"flex",gap:8}}>
        <div style={{flex:1,height:40,background:C.white,border:`1px solid ${C.border}`,borderRadius:20,display:"flex",alignItems:"center",padding:"0 12px",gap:6}}>
          <span style={{fontSize:14}}>🔍</span><span style={{fontSize:13,color:C.stone}}>ทันตกรรม...</span>
        </div>
        <div style={{height:40,background:C.coral,borderRadius:20,padding:"0 14px",display:"flex",alignItems:"center",cursor:"pointer"}}>
          <span style={{fontSize:13,fontWeight:600,color:C.white}}>ค้นหา</span>
        </div>
      </div>
      <div style={{display:"flex",gap:6}}>
        {[["ใกล้ฉัน",false],["เปิดอยู่",false],["ในสิทธิ์",true],["ทันตกรรม",true]].map(([l,a])=>(
          <Chip key={l} label={l} active={a} onClick={()=>{}}/>
        ))}
      </div>
      <div style={{...S.card,background:C.coralLight,border:`1px solid ${C.coral}33`,padding:"10px 14px"}}>
        <div style={{fontSize:12,fontWeight:600,color:C.coralDark}}>สิทธิ์ทำฟัน คงเหลือ ฿ 900</div>
        <div style={{fontSize:12,color:C.stone,marginTop:2}}>ใช้ได้ที่คลินิกทันตกรรมที่ลงทะเบียนกับ สปสช.</div>
      </div>
      <div style={S.p}>พบ 4 คลินิกทันตกรรม ในสิทธิ์ของคุณ</div>
      {[
        {n:1,name:"คลินิกทันตกรรมเมคยูสมายล์",open:true,time:"ถึง 20:00",dist:"0.92 กม."},
        {n:2,name:"คลินิกทันตกรรมโบรส์",open:false,time:"เปิด 09:00",dist:"1.01 กม."},
        {n:3,name:"ชุมชนทันตกรรมลาซาล",open:true,time:"ถึง 17:00",dist:"1.07 กม."},
      ].map(c=>(
        <div key={c.n} style={{...S.card,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start"}}>
          <div style={{width:24,height:24,borderRadius:12,background:C.coralLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:C.coral,flexShrink:0,marginTop:2}}>{c.n}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{c.name}</div>
            <div style={{fontSize:12,color:C.stone}}>ในสิทธิ์ · เบิกได้สูงสุด ฿900</div>
            <div style={{display:"flex",alignItems:"center",gap:5,marginTop:3}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:c.open?C.green:C.red}}/>
              <span style={{fontSize:12,color:c.open?C.green:C.red}}>{c.open?"เปิดอยู่":"ปิดแล้ว"} · {c.time}</span>
            </div>
          </div>
          <div style={{fontSize:12,fontWeight:600,color:C.coral}}>{c.dist}</div>
        </div>
      ))}
    </div>
    <BNav active="svc" go={go}/>
  </>;
}

/* ── RIGHTS ── */
function Rights({go}){
  return <>
    <SBar/><ABar title="สิทธิ์การรักษา" onBack={()=>go(F.HOME)}/>
    <div style={S.body}>
      {/* header card */}
      <div style={{...S.card,borderLeft:`3px solid ${C.coral}`,borderRadius:"0 16px 16px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
          <div><div style={S.h}>ประกันสังคม</div><div style={S.p}>รพ.รวมใจประชารักษ์</div></div>
          <span style={S.bdg(C.greenLight,C.green)}>ใช้งานได้</span>
        </div>
        <div style={S.div}/>
        <div style={S.p}>วงเงินรักษาปีนี้</div>
        <div style={{fontSize:17,fontWeight:700,color:C.ink,marginTop:2,marginBottom:6}}>฿ 0 / 20,000 <span style={{fontSize:12,fontWeight:400,color:C.stone}}>ปี 2568</span></div>
        <div style={{height:5,background:C.mist,borderRadius:3}}/>
      </div>
      {/* สิทธิ์แต่ละประเภท — ตาม Figma มี icon list */}
      <div style={S.lbl}>สิทธิ์แต่ละประเภท</div>
      {[
        {ic:"🦷",name:"ทันตกรรม",sub:"฿8,000 ต่อปี / ฿900",badge:"ใช้งานได้",bbg:C.greenLight,bcol:C.green,action:()=>go(F.RIGHTS2)},
        {ic:"🏥",name:"รักษาที่ รพ.",sub:"ในระบบ รพ. รพ.ม.",badge:"ใช้งานได้",bbg:C.greenLight,bcol:C.green},
        {ic:"✓","name":"วัคซีน",sub:"จ–ศ 09:00-16:00",badge:"",action:null},
        {ic:"💉",name:"อุ้งเชิงกราน",sub:"ปีละ 1 ครั้ง",badge:"ใช้งานได้",bbg:C.greenLight,bcol:C.green},
      ].map((r,i)=>(
        <div key={i} onClick={r.action} style={{...S.card,padding:"11px 14px",display:"flex",alignItems:"center",gap:10,cursor:r.action?"pointer":"default"}}>
          <div style={{width:34,height:34,borderRadius:8,background:C.coralLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{r.ic}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{r.name}</div>
            <div style={{fontSize:12,color:C.stone}}>{r.sub}</div>
          </div>
          {r.badge&&<span style={S.bdg(r.bbg,r.bcol)}>{r.badge}</span>}
          {r.action&&<div style={{fontSize:14,color:C.border,marginLeft:2}}>›</div>}
        </div>
      ))}
    </div>
    <BNav active="svc" go={go}/>
  </>;
}

/* ── RIGHTS2 (dental detail) ── */
function Rights2({go}){
  return <>
    <SBar/><ABar title="สิทธิ์การรักษา" onBack={()=>go(F.RIGHTS)}/>
    <div style={S.body}>
      {/* สิทธิ์ทันตกรรม card */}
      <div style={{...S.card}}>
        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
          <span style={{fontSize:13,fontWeight:600,color:C.ink}}>🦷 สิทธิ์ทันตกรรม</span>
          <span style={S.bdg(C.greenLight,C.green)}>ใช้งานได้</span>
        </div>
        <div style={S.div}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
          <div style={S.p}>ใช้ได้ที่ ฿80 – คงเหลือ ฿900</div>
          <div style={{fontSize:15,fontWeight:700,color:C.coral}}>฿ 900 / 0</div>
        </div>
      </div>
      {/* บริการที่ใช้ได้ */}
      <div style={S.lbl}>บริการที่ใช้สิทธิ์ได้</div>
      <div style={S.card}>
        {[
          ["อุดฟัน","เบิกได้ตามจริง",false],
          ["ถอนฟัน","เบิกได้ตามจริง",false],
          ["ขูดหินปูน","ปีละ 2 ครั้ง",false],
          ["ใส่ฟันปลอม","ไม่ครอบคลุม",true],
        ].map(([sv,note,red])=>(
          <div key={sv} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.mist}`}}>
            <span style={{fontSize:13,color:C.ink}}>{sv}</span>
            <span style={{fontSize:12,color:red?C.red:C.stone}}>{note}</span>
          </div>
        ))}
      </div>
      {/* คำเตือน */}
      <div style={{...S.card,background:C.coralLight,border:`1px solid ${C.coral}33`,padding:"10px 14px"}}>
        <div style={{fontSize:12,color:C.coralDark,lineHeight:1.6}}>
          · ต้องใช้ที่คลินิกทันตกรรมที่ลงทะเบียนกับ สปสช.<br/>
          · ถ้าเกินวงเงิน ต้องจ่ายส่วนต่างเอง
        </div>
      </div>
      <div onClick={()=>go(F.FIND2)} style={S.bp()}><span style={S.bpt}>ค้นหาคลินิกทันตกรรมในสิทธิ์</span></div>
    </div>
    <BNav active="svc" go={go}/>
  </>;
}

/* ── APPOINTMENT ── */
function Appt({go}){
  return <>
    <SBar/><ABar title="วันนัด" onBack={()=>go(F.HOME)}/>
    <div style={S.body}>
      <div style={S.lbl}>นัดถัดไป</div>
      {/* highlight card — ตาม Figma มี countdown ขวา */}
      <div style={{...S.card,border:`1.5px solid ${C.coral}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div style={{flex:1}}>
            <span style={S.bdg(C.coralLight,C.coralDark)}>ใน 18 วัน</span>
            <div style={{...S.h,marginTop:6}}>ตรวจเลือด + พบแพทย์</div>
            <div style={S.p}>รพ.รวมใจประชารักษ์</div>
            <div style={S.p}>พ.ค. 2568 · 09:00 น.</div>
          </div>
          <div style={{textAlign:"right",paddingLeft:8}}>
            <div style={{fontSize:40,fontWeight:700,color:C.coral,lineHeight:1}}>18</div>
            <div style={{fontSize:11,color:C.stone}}>วัน</div>
          </div>
        </div>
        <div style={{...S.p,color:C.coralDark,marginTop:6,fontSize:12}}>⚠ ต้องเจาะเลือดก่อน 07:00 น. + งดอาหาร</div>
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <div onClick={()=>go(F.APPT2)} style={{...S.bp(),flex:1,height:38}}><span style={{...S.bpt,fontSize:13}}>ดู checklist</span></div>
          <div style={{...S.bs,flex:1,height:38}}><span style={{...S.bst,fontSize:13}}>เพิ่มปฏิทิน</span></div>
        </div>
      </div>
      {/* past */}
      <div style={S.lbl}>นัดที่ผ่านมา</div>
      {[
        {t:"ตรวจเลือด + รับยา",s:"มี.ค. 2568 · รพ.รวมใจฯ",dim:false},
        {t:"ตรวจเลือด + รับยา",s:"ก.พ. 2568 · รพ.รวมใจฯ",dim:true},
      ].map((v,i)=>(
        <div key={i} style={{...S.card,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start",opacity:v.dim?.6:1}}>
          <div style={{width:9,height:9,borderRadius:"50%",background:C.stone,marginTop:5,flexShrink:0}}/>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{v.t}</div>
            <div style={{fontSize:12,color:C.stone}}>{v.s}</div>
          </div>
          <span style={S.bdg(C.greenLight,C.green)}>เสร็จ</span>
        </div>
      ))}
      {/* คาดการณ์ */}
      <div style={{...S.card,background:C.mistDark,border:`1px dashed ${C.border}`,padding:"10px 14px"}}>
        <div style={{fontSize:13,fontWeight:600,color:C.ink}}>ส.ค. 2568 · ตรวจเลือดซ้ำ</div>
        <div style={{fontSize:12,color:C.stone,marginTop:2}}>ทุก 3 เดือน · ยังไม่ได้นัด</div>
        <div style={{...S.bs,height:32,marginTop:8}}><span style={{...S.bst,fontSize:12}}>ขอนัดล่วงหน้า</span></div>
      </div>
    </div>
    <BNav active="appt" go={go}/>
  </>;
}

/* ── APPT2 (checklist) ── */
function Appt2({go}){
  const [chk,setChk]=useState([true,false,false,false]);
  const items=[
    "งดอาหารและน้ำหลังเที่ยงคืน",
    "นำยาเดิมทั้งหมดไปด้วย",
    "บัตรประชาชน / ผู้ป่วย",
    "รถวีลแชร์ / ผู้ดูแล",
  ];
  return <>
    <SBar/><ABar title="วันนัด" onBack={()=>go(F.APPT)}/>
    <div style={S.body}>
      <div style={{...S.card,borderLeft:`3px solid ${C.coral}`,borderRadius:"0 16px 16px 0"}}>
        <div style={S.h}>ตรวจเลือด + พบแพทย์</div>
        <div style={S.p}>รพ.รวมใจประชารักษ์ · พ.ค. 2568 · 09:00 น.</div>
        <div style={S.p}>คาดใช้เวลา ~3 ชั่วโมง</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={S.lbl}>checklist ก่อนไป</div>
        <span style={{fontSize:12,color:C.stone}}>{chk.filter(Boolean).length}/{items.length} เสร็จ</span>
      </div>
      <div style={S.card}>
        {items.map((item,i)=>(
          <div key={i} onClick={()=>setChk(c=>c.map((v,j)=>j===i?!v:v))}
            style={{display:"flex",gap:10,alignItems:"flex-start",padding:"9px 0",borderBottom:i<items.length-1?`1px solid ${C.mist}`:"none",cursor:"pointer"}}>
            <div style={{width:22,height:22,borderRadius:6,background:chk[i]?C.coral:C.white,border:chk[i]?"none":`1.5px solid ${C.border}`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",marginTop:1}}>
              {chk[i]&&<span style={{color:C.white,fontSize:13,fontWeight:700}}>✓</span>}
            </div>
            <span style={{fontSize:13,color:chk[i]?C.stone:C.ink,textDecoration:chk[i]?"line-through":"none",lineHeight:1.4}}>{item}</span>
          </div>
        ))}
      </div>
      {/* Amlodipine alert */}
      <div style={{...S.card,background:C.warnLight,border:`1px solid ${C.warn}44`,padding:"10px 14px"}}>
        <div style={{fontSize:13,fontWeight:600,color:C.warn}}>⚠ Amlodipine ใกล้หมด</div>
        <div style={{fontSize:12,color:C.stone,marginTop:2}}>แจ้งแพทย์ขอใบสั่งยาในวันนัดนี้</div>
      </div>
      <div style={S.bp()}><span style={S.bpt}>เพิ่มใน Google Calendar</span></div>
      <div style={S.bs}><span style={S.bst}>โทรยืนยันนัด · รพ.รวมใจฯ</span></div>
    </div>
    <BNav active="appt" go={go}/>
  </>;
}

/* ── PROFILE ── */
function Profile({go}){
  return <>
    <SBar/><ABar title="ฉัน"/>
    <div style={S.body}>
      {/* avatar */}
      <div style={{display:"flex",alignItems:"center",gap:14,padding:"4px 0"}}>
        <div style={{width:54,height:54,borderRadius:"50%",background:C.coral,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:700,color:C.white,flexShrink:0}}>อ</div>
        <div>
          <div style={S.h}>อริยา ธีระดากร</div>
          <div style={S.p}>อายุ 34 ปี · หญิง</div>
          <div style={S.p}>เลขบัตร ····0635</div>
        </div>
      </div>
      <div style={S.div}/>
      {/* สิทธิ์ + เปลี่ยน รพ. */}
      <div style={{...S.card,padding:"11px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:12,fontWeight:600,color:C.ink}}>ประกันสังคม · ใช้งานได้</div>
          <div style={S.p}>รพ.รวมใจประชารักษ์</div>
        </div>
        <span style={S.bdg(C.coralLight,C.coralDark)}>เปลี่ยน รพ.</span>
      </div>
      {/* menu */}
      <div style={S.card}>
        {[
          ["👤","ข้อมูลส่วนตัว","ที่อยู่ · เบอร์โทร · อีเมล"],
          ["👨‍👩‍👧","บุคคลในครอบครัว","จัดการสมาชิกในสิทธิ์"],
          ["🔔","การแจ้งเตือน","ตั้งค่าการแจ้งเตือนนัดหมาย"],
          ["🔒","ความปลอดภัย","PIN · Face ID"],
          ["📞","ติดต่อสปสช.","สายด่วน 1330"],
        ].map(([ic,t,sub])=>(
          <div key={t} style={{display:"flex",gap:10,alignItems:"center",padding:"9px 0",borderBottom:`1px solid ${C.mist}`}}>
            <div style={{width:32,height:32,borderRadius:8,background:C.coralLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{ic}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{t}</div>
              <div style={{fontSize:11,color:C.stone}}>{sub}</div>
            </div>
            <div style={{fontSize:16,color:C.border}}>›</div>
          </div>
        ))}
      </div>
      <div style={{...S.bs,marginTop:2}}><span style={{...S.bst,color:C.red}}>ออกจากระบบ</span></div>
    </div>
    <BNav active="me" go={go}/>
  </>;
}

/* ── EMERGENCY SCREENS ── */
function Emergency({go}){
  const [urg,setUrg]=useState("urgent");
  const [doc,setDoc]=useState(true);
  return <>
    <SBar/><ABar title="รักษาด่วน" onBack={()=>go(F.HOME)}/>
    <div style={S.body}>
      <div style={S.h}>อธิบายอาการสั้นๆ</div>
      <div style={S.p}>ระบบจะช่วยหาทางออกที่เร็วที่สุด โดยไม่ต้องเดินทางไปอนามัยเอง</div>
      <div style={S.lbl}>อาการหลัก</div>
      <div style={{height:44,background:C.white,border:`1px solid ${C.border}`,borderRadius:10,display:"flex",alignItems:"center",padding:"0 14px",fontSize:13,color:C.ink}}>เส้นเอ็นฉีก · ต้องผ่าตัด</div>
      <div style={S.lbl}>มีผลตรวจจากที่อื่นมาแล้วไหม?</div>
      <div style={{display:"flex",gap:8}}>
        {[[true,"มี (เอกซเรย์/MRI)"],[false,"ยังไม่มี"]].map(([v,l])=>(
          <div key={String(v)} onClick={()=>setDoc(v)}
            style={{flex:1,padding:"10px 8px",borderRadius:10,textAlign:"center",cursor:"pointer",fontSize:12,fontWeight:600,border:doc===v?`2px solid ${C.coral}`:`1px solid ${C.border}`,background:doc===v?C.coralLight:C.white,color:doc===v?C.coralDark:C.stone}}>{l}</div>
        ))}
      </div>
      <div style={S.lbl}>ระดับความเร่งด่วน</div>
      <div style={{display:"flex",gap:8}}>
        {[["urgent","ด่วนมาก\n(< 2 สัปดาห์)"],["month","ภายใน\n1 เดือน"]].map(([v,l])=>(
          <div key={v} onClick={()=>setUrg(v)}
            style={{flex:1,padding:"10px 8px",borderRadius:10,textAlign:"center",cursor:"pointer",fontSize:12,fontWeight:600,whiteSpace:"pre-line",lineHeight:1.4,border:urg===v?`2px solid ${C.coral}`:`1px solid ${C.border}`,background:urg===v?C.coralLight:C.white,color:urg===v?C.coralDark:C.stone}}>{l}</div>
        ))}
      </div>
      <div style={{...S.card,background:C.greenLight,border:`1px solid ${C.green}33`,padding:"10px 14px"}}>
        <div style={{fontSize:11,color:C.green,fontWeight:600}}>✓ ข้อมูลอัตโนมัติจากสิทธิ์</div>
        <div style={{fontSize:13,color:C.ink,marginTop:2}}>กฤต วงศ์สมบูรณ์ · รพ.รวมใจประชารักษ์</div>
      </div>
      <div onClick={()=>go(F.FT)} style={S.bp()}><span style={S.bpt}>ดูตัวเลือกการรักษา →</span></div>
    </div>
    <BNav active="home"/>
  </>;
}

function FastTrack({go}){
  return <>
    <SBar/><ABar title="ตัวเลือกของคุณ" onBack={()=>go(F.EMG)}/>
    <div style={S.body}>
      <span style={S.bdg(C.coralLight,C.coralDark)}>กรณีด่วน</span>
      <div style={S.p}>ระบบพบ 2 วิธีขอใบส่งตัวโดยไม่ต้องเดินทาง</div>
      <div style={{...S.card,border:`1.5px solid ${C.coral}`}}>
        <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}}>
          <div style={{width:40,height:40,borderRadius:10,background:C.coralLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>📞</div>
          <div style={{flex:1}}>
            <div style={S.h}>โทรอนามัยในเขต</div>
            <div style={S.p}>อนามัยวัดสิงห์ · 0.8 กม.</div>
            <div style={{display:"flex",alignItems:"center",gap:5,marginTop:3}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:C.green}}/>
              <span style={{fontSize:12,color:C.green,fontWeight:500}}>เปิดอยู่ · จ–ศ 08:00–16:00</span>
            </div>
          </div>
        </div>
        <div style={{...S.bp(),height:40}}><span style={{...S.bpt,fontSize:13}}>โทรเลย · 1 tap</span></div>
      </div>
      <div style={S.card}>
        <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}}>
          <div style={{width:40,height:40,borderRadius:10,background:C.mist,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>📄</div>
          <div style={{flex:1}}>
            <div style={S.h}>ขอใบส่งตัวออนไลน์</div>
            <div style={S.p}>แนบผลตรวจ + ส่งคำขอ</div>
            <div style={S.p}>รออนุมัติ 1–2 วันทำการ</div>
          </div>
        </div>
        <div onClick={()=>go(F.FORM)} style={{...S.bs,height:40}}><span style={{...S.bst,fontSize:13}}>ยื่นคำขอออนไลน์ →</span></div>
      </div>
    </div>
    <BNav active="home"/>
  </>;
}

function Form({go}){
  const [up,setUp]=useState(false);
  return <>
    <SBar/><ABar title="ขึ้นคำขอใบส่งตัว" onBack={()=>go(F.FT)}/>
    <div style={S.body}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{flex:1,height:4,background:C.border,borderRadius:2}}><div style={{width:"66%",height:4,background:C.coral,borderRadius:2}}/></div>
        <span style={{fontSize:11,color:C.stone}}>ขั้นตอน 2/3</span>
      </div>
      <div style={S.lbl}>ข้อมูลอัตโนมัติจากสิทธิ์</div>
      <div style={{...S.card,background:C.greenLight,border:`1px solid ${C.green}33`,padding:"10px 14px"}}>
        <div style={{fontSize:11,color:C.green,fontWeight:600,marginBottom:3}}>✓ ดึงข้อมูลอัตโนมัติ — ไม่ต้องกรอกเอง</div>
        <div style={{fontSize:13,color:C.ink}}>กฤต วงศ์สมบูรณ์</div>
        <div style={{fontSize:12,color:C.stone}}>เลขบัตร 1103700960635</div>
        <div style={{fontSize:12,color:C.stone}}>สิทธิ์ รพ.รวมใจประชารักษ์</div>
      </div>
      <div style={S.lbl}>แนบผลตรวจจาก รพ.เดิม</div>
      <div onClick={()=>setUp(true)} style={{...S.card,border:up?`1.5px solid ${C.green}`:`1.5px dashed ${C.border}`,background:up?C.greenLight:C.white,textAlign:"center",padding:"18px",cursor:"pointer"}}>
        {up?<div style={{fontSize:13,color:C.green,fontWeight:600}}>✓ MRI_result.pdf แนบแล้ว</div>:<><div style={{fontSize:24,marginBottom:6}}>📎</div><div style={{fontSize:13,color:C.stone}}>+ แนบไฟล์ / ถ่ายรูปผลตรวจ</div></>}
      </div>
      <div style={S.lbl}>สาเหตุที่ต้องการใบส่งตัว</div>
      <div style={{height:68,background:C.white,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 14px",fontSize:13,color:C.ink}}>เส้นเอ็นฉีก ต้องผ่าตัดภายใน 2 สัปดาห์ มีผล MRI แล้ว</div>
      <div onClick={()=>go(F.STS)} style={S.bp()}><span style={S.bpt}>ส่งคำขอ</span></div>
    </div>
    <BNav active="home"/>
  </>;
}

function Status({go}){
  const steps=[
    {l:"ส่งคำขอแล้ว",s:"24 เม.ย. 2568",done:true},
    {l:"อนามัยกำลังตรวจสอบ",s:"รอ 1–2 วันทำการ",active:true},
    {l:"อนุมัติ + ส่ง รพ."},
    {l:"นัดหมายผ่าตัด"},
  ];
  return <>
    <SBar/><ABar title="ติดตามสถานะ" onBack={()=>go(F.FORM)}/>
    <div style={S.body}>
      <span style={S.bdg(C.warnLight,C.warn)}>กำลังดำเนินการ</span>
      <div style={S.h}>ใบส่งตัว — เส้นเอ็นฉีก</div>
      <div style={S.p}>ยื่นแล้ว · 24 เม.ย. 2568</div>
      <div style={S.div}/>
      <div style={S.card}>
        {steps.map((st,i)=>(
          <div key={i} style={{display:"flex",gap:12,paddingBottom:i<steps.length-1?14:0}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",flexShrink:0}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:st.done?C.green:st.active?C.coral:C.border,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:C.white,fontWeight:700}}>
                {st.done?"✓":st.active?"●":""}
              </div>
              {i<steps.length-1&&<div style={{width:2,flex:1,minHeight:14,background:st.done?C.green:C.border,marginTop:4}}/>}
            </div>
            <div style={{paddingTop:4}}>
              <div style={{fontSize:14,fontWeight:st.active?700:st.done?500:400,color:st.active?C.ink:st.done?C.stone:C.border}}>{st.l}</div>
              {st.s&&<div style={{fontSize:12,color:C.stone,marginTop:2}}>{st.s}</div>}
            </div>
          </div>
        ))}
      </div>
      <div style={{...S.card,background:C.coralLight,border:`1px solid ${C.coral}33`}}>
        <div style={{fontSize:13,color:C.coralDark}}>🔔 แจ้งเตือนทันทีเมื่ออนุมัติ — ไม่ต้องโทรเช็คเอง</div>
      </div>
      <div style={{...S.card,background:C.greenLight}}>
        <div style={{fontSize:13,color:C.green,fontWeight:600}}>ยังทันผ่าตัดตามกำหนด 2 สัปดาห์</div>
      </div>
      <div onClick={()=>go(F.HOME)} style={S.bs}><span style={S.bst}>← กลับหน้าหลัก</span></div>
    </div>
    <BNav active="home"/>
  </>;
}

/* ── MENU ── */
const MENUS=[
  {id:F.LOGIN,  label:"🚨 Emergency Referral Flow",   sub:"Log-in → ตรวจสอบ → เลือกวิธี → ฟอร์ม → สถานะ (6 screens)",bg:C.coralLight,border:C.coral,col:C.coralDark},
  {id:F.HIST,   label:"📋 ประวัติการรักษา",           sub:"History → Treatment → ยาที่ได้รับ",bg:C.mist,border:"#cdd4d7",col:C.ink},
  {id:F.FIND,   label:"🔍 ค้นหาหน่วยบริการ",          sub:"Find Clinic → Clinic detail → In-rights filter",bg:C.mist,border:"#cdd4d7",col:C.ink},
  {id:F.RIGHTS, label:"🛡️ สิทธิ์การรักษา",            sub:"Rights overview → Dental detail → Find in-rights",bg:C.mist,border:"#cdd4d7",col:C.ink},
  {id:F.APPT,   label:"📅 วันนัด",                   sub:"Appointment overview → Prep checklist",bg:C.mist,border:"#cdd4d7",col:C.ink},
  {id:F.PROFILE,label:"👤 หน้าฉัน (Profile)",         sub:"ข้อมูลส่วนตัว · สิทธิ์ · เมนูตั้งค่า",bg:C.mist,border:"#cdd4d7",col:C.ink},
];

/* ── ROOT ── */
export default function App(){
  const [scr,setScr]=useState("menu");
  const go=(sc)=>setScr(sc);
  const home=()=>setScr("menu");

  const renderScreen=()=>{
    switch(scr){
      case "menu":     return null;
      case F.LOGIN:    return <Login go={go}/>;
      case F.HOME:     return <Home go={go}/>;
      case F.EMG:      return <Emergency go={go}/>;
      case F.FT:       return <FastTrack go={go}/>;
      case F.FORM:     return <Form go={go}/>;
      case F.STS:      return <Status go={go}/>;
      case F.HIST:     return <History go={go}/>;
      case F.TREAT:    return <Treatment go={go}/>;
      case F.MED:      return <Medical go={go}/>;
      case F.FIND:     return <Find go={go}/>;
      case F.CLINIC:   return <Clinic go={go}/>;
      case F.FIND2:    return <Find2 go={go}/>;
      case F.RIGHTS:   return <Rights go={go}/>;
      case F.RIGHTS2:  return <Rights2 go={go}/>;
      case F.APPT:     return <Appt go={go}/>;
      case F.APPT2:    return <Appt2 go={go}/>;
      case F.PROFILE:  return <Profile go={go}/>;
      default:         return <Home go={go}/>;
    }
  };

  return (
    <div style={S.wrap}>
      <div style={{width:"100%",maxWidth:420,marginBottom:20,textAlign:"center"}}>
        <div style={{fontSize:22,fontWeight:700,color:C.ink,letterSpacing:"-.02em"}}>สปสช. Redesign</div>
        <div style={{fontSize:13,color:C.stone,marginTop:2}}>Interactive prototype · Ariya Teeradakorn</div>
      </div>

      {/* menu */}
      {scr==="menu"&&(
        <div style={{width:"100%",maxWidth:420,display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
          <div style={{fontSize:12,fontWeight:600,color:C.stone,letterSpacing:".08em",textTransform:"uppercase",textAlign:"center",marginBottom:4}}>เลือก flow ที่ต้องการดู</div>
          {MENUS.map(m=>(
            <div key={m.id} onClick={()=>go(m.id)}
              style={{background:m.bg,border:`1.5px solid ${m.border}`,borderRadius:14,padding:"13px 16px",cursor:"pointer",display:"flex",gap:12,alignItems:"center"}}>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:700,color:m.col}}>{m.label}</div>
                <div style={{fontSize:11,color:C.stone,marginTop:2}}>{m.sub}</div>
              </div>
              <div style={{fontSize:18,color:C.border}}>›</div>
            </div>
          ))}
        </div>
      )}

      {/* phone */}
      {scr!=="menu"&&(
        <div style={S.phone}>{renderScreen()}</div>
      )}

      {/* reset */}
      {scr!=="menu"&&(
        <div style={{marginTop:20,textAlign:"center"}}>
          <div onClick={home} style={{fontSize:13,color:C.coral,cursor:"pointer",fontWeight:600,marginBottom:8}}>← กลับเมนูหลัก</div>
          <div style={{fontSize:12,color:C.stone}}>
            <a href="nhso-case.html" style={{color:C.coral,fontWeight:600}}>Case study →</a>{" · "}
            <a href="index.html" style={{color:C.stone}}>Portfolio</a>
          </div>
        </div>
      )}
    </div>
  );
}