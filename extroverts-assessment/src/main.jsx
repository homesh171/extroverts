import React,{useMemo,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const locations={Rajasthan:['Jaipur','Jodhpur','Udaipur','Kota'],Delhi:['New Delhi'],Maharashtra:['Mumbai','Pune','Nagpur'],Karnataka:['Bengaluru','Mysuru'],Gujarat:['Ahmedabad','Surat'],WestBengal:['Kolkata']};
const steps=['Verify','Profile','About you','Finish'];

function App(){
 const [page,setPage]=useState('home');
 const [step,setStep]=useState(0);
 const [data,setData]=useState({email:'',otp:'',name:'',age:'',pronouns:'',state:'',city:'',college:'',bio:''});
 const [errors,setErrors]=useState({}); const [toast,setToast]=useState(''); const [loading,setLoading]=useState(false);
 const cities=useMemo(()=>data.state?locations[data.state]||[]:[],[data.state]);
 const update=(k,v)=>setData(d=>({...d,[k]:v}));
 const notify=m=>{setToast(m);setTimeout(()=>setToast(''),3000)};
 const validate=()=>{const e={};
   if(step===0){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))e.email='Enter a valid email address.'}
   if(step===1){if(!data.otp||data.otp!=='123456')e.otp='Use the demo OTP 123456.'}
   if(step===2){if(!data.name.trim())e.name='Name is required.'; if(!data.age)e.age='Age is required.'; else if(+data.age<18)e.age='You must be 18 or older.'; else if(+data.age>100)e.age='Enter a valid age.'; if(!data.pronouns)e.pronouns='Choose your pronouns.'}
   if(step===3){if(!data.state)e.state='Select a state.'; if(!data.city)e.city='Select a city.'; if(!data.college.trim())e.college='Enter your college or workplace.'; if(data.bio.length>160)e.bio='Keep your bio under 160 characters.'}
   setErrors(e); return Object.keys(e).length===0;
 };
 const next=()=>{if(!validate())return; if(step===3){setLoading(true);setTimeout(()=>{setLoading(false);setPage('success')},900);return} setLoading(true);setTimeout(()=>{setLoading(false);setStep(s=>s+1);setErrors({})},450)};
 const back=()=>{if(step===0){setPage('home')}else{setStep(s=>s-1);setErrors({})}};
 const start=()=>{setPage('signup');setStep(0);setErrors({})};
 return <div className="app">
  <div className="glow g1"/><div className="glow g2"/>
  <header className="nav"><button className="brand" onClick={()=>setPage('home')}><span className="brandMark">E</span><span>extroverts</span></button><button className="termsLink" onClick={()=>setPage('terms')}>Terms</button></header>
  {toast&&<div className="toast">{toast}</div>}
  {page==='home'&&<Home onStart={start} onTerms={()=>setPage('terms')}/>}
  {page==='terms'&&<Terms onBack={()=>setPage('home')}/>} 
  {page==='signup'&&<Signup step={step} data={data} update={update} errors={errors} cities={cities} loading={loading} next={next} back={back} notify={notify}/>}
  {page==='success'&&<Success onHome={()=>setPage('home')}/>} 
 </div>
}

function Home({onStart,onTerms}){return <main className="hero"><div className="heroCopy"><div className="pill">REAL PEOPLE · REAL VIBES</div><h1>Turn any night<br/><em>into a party.</em></h1><p>Find real events, meet real people, and make memories worth talking about. No endless scrolling. Just go out and vibe.</p><div className="actions"><button className="primary" onClick={onStart}>Create your profile <span>→</span></button><button className="ghost" onClick={onTerms}>Read terms</button></div><div className="mini"><span className="avatars"><i/> <i/> <i/> <i/></span><span>Join people finding their next vibe</span></div></div><div className="heroArt"><div className="orb"><div className="card c1">🎉<b>Party tonight</b><small>12 people going</small></div><div className="card c2">📍<b>Near you</b><small>0.8 km away</small></div><div className="center">E</div></div></div></main>}

function Terms({onBack}){return <main className="simple"><button className="back" onClick={onBack}>← Back</button><div className="panel"><div className="pill">BEFORE YOU JOIN</div><h2>Terms & Conditions</h2><p className="lead">Extroverts is built for meeting people and attending real-world events. Please use the platform responsibly and respectfully.</p><section><h3>1. Be respectful</h3><p>Treat other members, hosts and guests with respect. Harassment, threats and discriminatory behavior are not welcome.</p></section><section><h3>2. Real-world meetups</h3><p>Use your judgment when meeting people or attending events. You are responsible for your own safety and decisions.</p></section><section><h3>3. Your profile</h3><p>Provide accurate information and do not impersonate another person. Keep your login details private.</p></section><section><h3>4. Content</h3><p>Only upload content you have the right to share. We may remove content that violates these terms.</p></section><button className="primary wide" onClick={onBack}>I understand</button></div></main>}

function Signup({step,data,update,errors,cities,loading,next,back,notify}){return <main className="signup"><div className="wizard"><div className="wizardTop"><button className="back" onClick={back}>← Back</button><span>{step+1} / 4</span></div><div className="progress"><i style={{width:`${(step+1)*25}%`}}/></div><div className="wizardBody">
 {step===0&&<Step title="Let’s get the party started." sub="Enter your email to create or continue your profile."><Field label="Email address" value={data.email} error={errors.email} onChange={v=>update('email',v)} placeholder="you@example.com" type="email" autoFocus/><Note text="We’ll use this only for account verification."/></Step>}
 {step===1&&<Step title="Check your inbox." sub={`We sent a 6-digit verification code to ${data.email}.`}><Field label="Verification code" value={data.otp} error={errors.otp} onChange={v=>update('otp',v.replace(/\D/g,'').slice(0,6))} placeholder="123456" inputMode="numeric" autoFocus/><button className="link" onClick={()=>notify('A new demo OTP has been sent.')}>Resend code</button><Note text="For this assessment, use 123456 to verify."/></Step>}
 {step===2&&<Step title="Tell us about you." sub="A few details help people recognize and connect with you."><Field label="Full name" value={data.name} error={errors.name} onChange={v=>update('name',v.slice(0,50))} placeholder="Your name"/><div className="two"><Field label="Age" value={data.age} error={errors.age} onChange={v=>update('age',v.replace(/\D/g,'').slice(0,3))} placeholder="18+" inputMode="numeric"/><Select label="Pronouns" value={data.pronouns} error={errors.pronouns} onChange={v=>update('pronouns',v)} options={['She / Her','He / Him','They / Them','Prefer not to say']}/></div></Step>}
 {step===3&&<Step title="Where do you hang out?" sub="Complete your profile so we can tailor nearby experiences."><Select label="State" value={data.state} error={errors.state} onChange={v=>{update('state',v);update('city','')}} options={Object.keys(locations).map(x=>x.replace(/([A-Z])/g,' $1').trim())}/><Select label="City" value={data.city} error={errors.city} onChange={v=>update('city',v)} options={cities} disabled={!data.state}/><Field label="College / workplace" value={data.college} error={errors.college} onChange={v=>update('college',v.slice(0,80))} placeholder="Where you spend your days"/><div className="bio"><label>Short bio <span>optional</span></label><textarea value={data.bio} maxLength="160" onChange={e=>update('bio',e.target.value)} placeholder="What is your vibe?"/><small>{data.bio.length}/160</small>{errors.bio&&<div className="error">{errors.bio}</div>}</div></Step>}
 <button className="primary wide submit" onClick={next} disabled={loading}>{loading?<><span className="spinner"/> Processing…</>:step===3?'Complete profile':'Continue'}<span>{!loading&&'→'}</span></button>
 </div></div></main>}
function Step({title,sub,children}){return <div className="step"><h2>{title}</h2><p className="sub">{sub}</p>{children}</div>}
function Field({label,value,error,onChange,placeholder,type='text',...props}){return <div className="field"><label>{label}</label><input {...props} type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={error?'invalid':''}/>{error&&<div className="error">{error}</div>}</div>}
function Select({label,value,error,onChange,options,disabled=false}){return <div className="field"><label>{label}</label><select value={value} disabled={disabled} onChange={e=>onChange(e.target.value)} className={error?'invalid':''}><option value="">Select {label.toLowerCase()}</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select>{error&&<div className="error">{error}</div>}</div>}
function Note({text}){return <div className="note">ⓘ {text}</div>}
function Success({onHome}){return <main className="success"><div className="successCard"><div className="check">✓</div><div className="pill">PROFILE COMPLETE</div><h2>You’re in.</h2><p>Your Extroverts profile is ready. The next step is finding your people and your next great night.</p><button className="primary wide" onClick={onHome}>Explore Extroverts →</button></div></main>}
createRoot(document.getElementById('root')).render(<App/>);
