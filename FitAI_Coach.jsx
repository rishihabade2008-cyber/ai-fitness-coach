import { useState, useEffect, useRef, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

const T = {
  bg:"#060610", surface:"#0C0C1E", s2:"#111128", s3:"#161632",
  border:"#1E1E3A", border2:"#282850",
  accent:"#FF4D00", accentD:"rgba(255,77,0,0.12)", accentB:"rgba(255,77,0,0.25)",
  teal:"#00D9A3", tealD:"rgba(0,217,163,0.1)",
  purple:"#7B5CF7", purpleD:"rgba(123,92,247,0.12)",
  yellow:"#FFB800", yellowD:"rgba(255,184,0,0.12)",
  blue:"#4FC3F7", blueD:"rgba(79,195,247,0.12)",
  text:"#FFFFFF", t2:"#B5B5D0", muted:"#6A6A8E",
};

/* ── DATA ── */
const WARMUP = [
  {name:"Jumping Jacks",dur:"90s",icon:"🏃",desc:"Full body activation"},
  {name:"Arm Circles",dur:"60s each",icon:"🔄",desc:"Shoulder mobility"},
  {name:"Hip Rotations",dur:"60s each",icon:"🌀",desc:"Hip joint prep"},
  {name:"Leg Swings",dur:"60s each",icon:"🦵",desc:"Hamstring & hip flexor"},
  {name:"Inchworms",dur:"8 reps",icon:"🐛",desc:"Full chain activation"},
];
const COOLDOWN = [
  {name:"Child's Pose",dur:"90s",icon:"🧘",muscle:"Spine, Lats"},
  {name:"Hamstring Stretch",dur:"60s each",icon:"🦵",muscle:"Hamstrings"},
  {name:"Pigeon Pose",dur:"90s each",icon:"🧘",muscle:"Hip Flexors, Glutes"},
  {name:"Chest Opener",dur:"60s",icon:"💪",muscle:"Chest, Shoulders"},
];
const CORE = [
  {name:"Plank",dur:"60s",sets:3,icon:"💪",muscle:"Full Core"},
  {name:"Russian Twists",sets:3,reps:"20",icon:"🔄",muscle:"Obliques"},
  {name:"Hanging Leg Raises",sets:3,reps:"12",icon:"🦵",muscle:"Lower Abs"},
  {name:"Dead Bug",sets:3,reps:"10 each",icon:"🐛",muscle:"Core Stability"},
];
const PUSH = {
  beginner:[
    {name:"Push-Ups",sets:3,reps:"10–12",icon:"💪",muscle:"Chest, Shoulders, Triceps",tip:"Keep core tight"},
    {name:"Incline Push-Ups",sets:3,reps:"12–15",icon:"💪",muscle:"Upper Chest",tip:"Hands on bench"},
    {name:"DB Shoulder Press",sets:3,reps:"12",icon:"🏋️",muscle:"Deltoids",tip:"Full ROM overhead"},
    {name:"Tricep Dips",sets:3,reps:"10–12",icon:"💪",muscle:"Triceps",tip:"Elbows back"},
  ],
  intermediate:[
    {name:"Barbell Bench Press",sets:4,reps:"8–10",icon:"🏋️",muscle:"Chest",tip:"Retract scapula"},
    {name:"Incline DB Press",sets:3,reps:"10–12",icon:"💪",muscle:"Upper Chest",tip:"30–45° angle"},
    {name:"Overhead Press",sets:4,reps:"8–10",icon:"🏋️",muscle:"Shoulders",tip:"Brace core"},
    {name:"Lateral Raises",sets:3,reps:"15",icon:"💪",muscle:"Side Delts",tip:"Slight bend in elbow"},
    {name:"Tricep Pushdown",sets:3,reps:"12–15",icon:"🏋️",muscle:"Triceps",tip:"Elbows pinned"},
  ],
  advanced:[
    {name:"Barbell Bench Press",sets:5,reps:"5",icon:"🏋️",muscle:"Chest",tip:"Arch + leg drive"},
    {name:"Incline Barbell Press",sets:4,reps:"6–8",icon:"🏋️",muscle:"Upper Chest",tip:"Touch upper chest"},
    {name:"Weighted Dips",sets:4,reps:"8–10",icon:"💪",muscle:"Chest, Triceps",tip:"Lean forward"},
    {name:"DB Flyes",sets:3,reps:"12–15",icon:"💪",muscle:"Chest Stretch",tip:"Slight elbow bend"},
    {name:"Arnold Press",sets:4,reps:"10–12",icon:"🏋️",muscle:"Full Deltoid",tip:"Supinate during press"},
  ],
};
const PULL = {
  beginner:[
    {name:"Lat Pulldown",sets:3,reps:"12",icon:"🏋️",muscle:"Lats",tip:"Pull to upper chest"},
    {name:"Dumbbell Row",sets:3,reps:"12 each",icon:"💪",muscle:"Mid Back",tip:"Elbow to hip"},
    {name:"Face Pulls",sets:3,reps:"15",icon:"🏋️",muscle:"Rear Delts",tip:"External rotate at top"},
    {name:"Bicep Curls",sets:3,reps:"12",icon:"💪",muscle:"Biceps",tip:"No swinging"},
  ],
  intermediate:[
    {name:"Pull-Ups",sets:4,reps:"8–10",icon:"💪",muscle:"Lats, Biceps",tip:"Dead hang to chin over"},
    {name:"Barbell Row",sets:4,reps:"8–10",icon:"🏋️",muscle:"Back",tip:"Hip hinge, row to navel"},
    {name:"Cable Row",sets:3,reps:"12",icon:"🏋️",muscle:"Mid Back",tip:"Full stretch at front"},
    {name:"Hammer Curls",sets:3,reps:"12",icon:"💪",muscle:"Brachialis",tip:"Neutral grip"},
  ],
  advanced:[
    {name:"Weighted Pull-Ups",sets:5,reps:"6–8",icon:"💪",muscle:"Lats",tip:"Controlled eccentric"},
    {name:"Pendlay Row",sets:4,reps:"6–8",icon:"🏋️",muscle:"Entire Back",tip:"Dead stop each rep"},
    {name:"Single-Arm DB Row",sets:4,reps:"10–12",icon:"💪",muscle:"Lats, Rhomboids",tip:"Full ROM"},
    {name:"Incline DB Curl",sets:3,reps:"12",icon:"💪",muscle:"Long Head Biceps",tip:"Full stretch"},
  ],
};
const LEGS = {
  beginner:[
    {name:"Bodyweight Squats",sets:3,reps:"15–20",icon:"🦵",muscle:"Quads, Glutes",tip:"Chest up, knees out"},
    {name:"Reverse Lunges",sets:3,reps:"10 each",icon:"🦵",muscle:"Quads, Hamstrings",tip:"Controlled step back"},
    {name:"Glute Bridges",sets:3,reps:"15",icon:"🍑",muscle:"Glutes, Hamstrings",tip:"Squeeze at top"},
    {name:"Calf Raises",sets:3,reps:"20",icon:"🦵",muscle:"Calves",tip:"Full ROM"},
  ],
  intermediate:[
    {name:"Barbell Back Squat",sets:4,reps:"8–10",icon:"🏋️",muscle:"Quads, Glutes",tip:"Break parallel"},
    {name:"Romanian Deadlift",sets:4,reps:"10",icon:"🏋️",muscle:"Hamstrings, Glutes",tip:"Hip hinge, bar close"},
    {name:"Leg Press",sets:3,reps:"12–15",icon:"🏋️",muscle:"Quads",tip:"Full depth"},
    {name:"Walking Lunges",sets:3,reps:"12 each",icon:"🦵",muscle:"Full Leg",tip:"Long stride"},
  ],
  advanced:[
    {name:"Back Squat",sets:5,reps:"5",icon:"🏋️",muscle:"Full Lower Body",tip:"Belt + wraps OK"},
    {name:"Deadlift",sets:4,reps:"5",icon:"🏋️",muscle:"Posterior Chain",tip:"Lat tension before pull"},
    {name:"Bulgarian Split Squat",sets:4,reps:"8–10",icon:"🦵",muscle:"Quads, Glutes",tip:"Knee tracks toe"},
    {name:"Leg Curl",sets:4,reps:"12",icon:"🏋️",muscle:"Hamstrings",tip:"Hip slightly elevated"},
  ],
};
const FULLBODY = {
  beginner:[
    {name:"Goblet Squat",sets:3,reps:"12",icon:"🦵",muscle:"Full Lower Body",tip:"Elbows in knees"},
    {name:"DB Row",sets:3,reps:"10 each",icon:"💪",muscle:"Back, Biceps",tip:"Controlled"},
    {name:"Push-Ups",sets:3,reps:"10",icon:"💪",muscle:"Chest, Triceps",tip:"Full ROM"},
    {name:"Glute Bridge",sets:3,reps:"15",icon:"🍑",muscle:"Glutes",tip:"Squeeze top"},
  ],
  intermediate:[
    {name:"Barbell Squat",sets:4,reps:"8",icon:"🏋️",muscle:"Lower Body",tip:"Depth + drive"},
    {name:"Pull-Ups",sets:3,reps:"8",icon:"💪",muscle:"Back",tip:"Dead hang"},
    {name:"Bench Press",sets:4,reps:"8",icon:"🏋️",muscle:"Chest",tip:"Retract scaps"},
    {name:"Romanian DL",sets:3,reps:"10",icon:"🏋️",muscle:"Hamstrings",tip:"Hip hinge"},
    {name:"Overhead Press",sets:3,reps:"10",icon:"🏋️",muscle:"Shoulders",tip:"Brace"},
  ],
  advanced:[
    {name:"Back Squat",sets:4,reps:"5",icon:"🏋️",muscle:"Lower Body",tip:"Heavy + full depth"},
    {name:"Weighted Pull-Ups",sets:4,reps:"6",icon:"💪",muscle:"Back",tip:"Controlled"},
    {name:"Bench Press",sets:4,reps:"5",icon:"🏋️",muscle:"Chest",tip:"Arch + drive"},
    {name:"Deadlift",sets:3,reps:"5",icon:"🏋️",muscle:"Full Body",tip:"Max effort"},
  ],
};
const CARDIO = {
  hiit:[
    {name:"Sprint Intervals",dur:"20 min",desc:"30s all-out / 30s walk × 20 rounds",cal:"~280 kcal"},
    {name:"Burpee EMOM",dur:"15 min",desc:"10 burpees every minute on the minute",cal:"~220 kcal"},
    {name:"Jump Rope HIIT",dur:"20 min",desc:"40s fast / 20s rest × 15 rounds",cal:"~240 kcal"},
  ],
  endurance:[
    {name:"Treadmill Run",dur:"35 min",desc:"Zone 2 — comfortable conversation pace",cal:"~300 kcal"},
    {name:"Cycling Steady-State",dur:"40 min",desc:"65–75% max HR on bike",cal:"~320 kcal"},
    {name:"Rowing Machine",dur:"30 min",desc:"2k intervals with 1 min rest",cal:"~280 kcal"},
  ],
  strength:[
    {name:"Sled Push/Pull",dur:"20 min",desc:"Heavy load, 20m runs × 10",cal:"~180 kcal"},
    {name:"Battle Ropes",dur:"15 min",desc:"30s on / 30s rest × 15",cal:"~160 kcal"},
  ],
};
const MEALS = {
  fatLoss:{
    veg:{
      breakfast:[
        {name:"Moong Dal Chilla",cal:280,p:18,c:32,f:8,desc:"3 chillas with mint chutney + curd"},
        {name:"Greek Yogurt Bowl",cal:220,p:20,c:24,f:4,desc:"250g yogurt, berries, chia seeds"},
        {name:"Oats + Whey",cal:300,p:28,c:38,f:6,desc:"Rolled oats, 1 scoop whey, banana"},
      ],
      lunch:[
        {name:"Palak Paneer (Light)",cal:320,p:24,c:18,f:14,desc:"200g paneer, spinach curry, 1 roti"},
        {name:"Quinoa Veggie Bowl",cal:380,p:16,c:55,f:8,desc:"Quinoa, roasted veg, tahini"},
        {name:"Dal + Brown Rice",cal:350,p:18,c:58,f:4,desc:"Protein dal, half cup brown rice"},
      ],
      dinner:[
        {name:"Grilled Paneer Salad",cal:280,p:20,c:10,f:16,desc:"100g grilled paneer, mixed greens"},
        {name:"Vegetable Soup + Roti",cal:300,p:12,c:44,f:6,desc:"Clear vegetable soup, 1 roti"},
        {name:"Egg White Bhurji",cal:200,p:26,c:8,f:6,desc:"5 egg whites scrambled with veggies"},
      ],
    },
    nonveg:{
      breakfast:[
        {name:"Egg White Omelette",cal:240,p:28,c:6,f:8,desc:"5 egg whites, spinach, mushrooms"},
        {name:"Chicken Poha",cal:320,p:30,c:28,f:8,desc:"Flattened rice with 150g chicken"},
        {name:"Scrambled Eggs + Toast",cal:280,p:24,c:22,f:10,desc:"3 whole eggs, multigrain toast"},
      ],
      lunch:[
        {name:"Grilled Chicken Breast",cal:350,p:46,c:18,f:8,desc:"220g chicken, salad, quinoa"},
        {name:"Tuna Salad Bowl",cal:280,p:38,c:8,f:10,desc:"Canned tuna, greens, olive oil"},
        {name:"Chicken Tikka + Salad",cal:380,p:42,c:14,f:12,desc:"Tandoori chicken, raita, veggies"},
      ],
      dinner:[
        {name:"Baked Salmon",cal:320,p:40,c:4,f:16,desc:"180g salmon, steamed broccoli"},
        {name:"Lean Beef Stir Fry",cal:340,p:38,c:14,f:12,desc:"Beef strips, bell peppers, mushrooms"},
        {name:"Egg Drop Soup + Chicken",cal:260,p:34,c:8,f:8,desc:"Protein-rich low-cal dinner"},
      ],
    },
  },
  muscleGain:{
    veg:{
      breakfast:[
        {name:"Masala Oats + Paneer",cal:520,p:32,c:62,f:14,desc:"Oats with 120g paneer, veggies"},
        {name:"Protein Smoothie Bowl",cal:480,p:40,c:52,f:10,desc:"Whey, banana, oats, peanut butter"},
        {name:"Paneer Bhurji + Toast",cal:500,p:30,c:45,f:18,desc:"Scrambled paneer, multigrain"},
      ],
      lunch:[
        {name:"Rajma Rice + Salad",cal:620,p:28,c:92,f:8,desc:"Kidney bean curry, rice, raita"},
        {name:"Chole + Rice",cal:600,p:26,c:90,f:10,desc:"Chickpea curry, 1 cup rice, raita"},
        {name:"Dal Makhani + Roti",cal:560,p:24,c:72,f:14,desc:"Rich lentil curry, 3 rotis"},
      ],
      dinner:[
        {name:"Tofu Bhurji + Roti",cal:480,p:30,c:50,f:14,desc:"Scrambled tofu, spiced, with rotis"},
        {name:"Paneer Tikka Wrap",cal:500,p:28,c:52,f:16,desc:"Grilled paneer, whole wheat wrap"},
        {name:"Mixed Dal + Rice",cal:520,p:24,c:74,f:10,desc:"Protein-rich mixed lentils"},
      ],
    },
    nonveg:{
      breakfast:[
        {name:"Egg Bhurji + Toast",cal:520,p:38,c:42,f:18,desc:"4 whole eggs scrambled, 2 toast"},
        {name:"Chicken Paratha",cal:580,p:44,c:65,f:14,desc:"Chicken stuffed whole wheat paratha"},
        {name:"Omelette + Rice",cal:550,p:40,c:55,f:16,desc:"4 egg omelette, steamed rice"},
      ],
      lunch:[
        {name:"Chicken Rice Bowl",cal:650,p:54,c:72,f:12,desc:"250g grilled chicken, rice, veggies"},
        {name:"Grilled Fish + Quinoa",cal:580,p:52,c:55,f:12,desc:"200g fish, quinoa, salad"},
        {name:"Egg Fried Rice",cal:560,p:28,c:70,f:16,desc:"3 whole eggs, rice, soy sauce"},
      ],
      dinner:[
        {name:"Beef + Sweet Potato",cal:620,p:52,c:58,f:14,desc:"Lean beef, sweet potato, greens"},
        {name:"Salmon + Brown Rice",cal:600,p:48,c:60,f:16,desc:"Baked salmon, brown rice, broccoli"},
        {name:"Chicken Pasta",cal:640,p:50,c:72,f:14,desc:"Grilled chicken, whole wheat pasta"},
      ],
    },
  },
};

/* ── UTILS ── */
const calcBMR = (w,h,a,g) => g==="male" ? 10*w+6.25*h-5*a+5 : 10*w+6.25*h-5*a-161;
const calcTDEE = (bmr,lv) => Math.round(bmr*({beginner:1.375,intermediate:1.55,advanced:1.725}[lv]||1.55));
const calcTarget = (tdee,goal) => ({fatLoss:tdee-400,muscleGain:tdee+300,strength:tdee+150,endurance:tdee-100,maintenance:tdee}[goal]||tdee);
const calcBMI = (w,h) => (w/((h/100)**2)).toFixed(1);
const getBMICat = (bmi) => {
  if(bmi<18.5) return {label:"Underweight",color:T.yellow};
  if(bmi<25)   return {label:"Normal Weight",color:T.teal};
  if(bmi<30)   return {label:"Overweight",color:"#FF9500"};
  return {label:"Obese",color:T.accent};
};
const pickRand = (arr) => arr[Math.floor(Math.random()*arr.length)];

const getDayPlan = (profile, dayIdx) => {
  const splits = ["Full Body","Push","Rest","Pull","Legs","Push & Pull","Rest"];
  const split = splits[dayIdx%7];
  const lv = profile.level||"intermediate";
  const isRest = split==="Rest";
  const cardioMap = {fatLoss:"hiit",muscleGain:"endurance",strength:"strength",endurance:"hiit",maintenance:"endurance"};
  const cardioType = cardioMap[profile.goal]||"endurance";
  let strength = [];
  if(split==="Push") strength = PUSH[lv]||PUSH.intermediate;
  else if(split==="Pull") strength = PULL[lv]||PULL.intermediate;
  else if(split==="Legs") strength = LEGS[lv]||LEGS.intermediate;
  else if(split==="Push & Pull") strength = [...(PUSH[lv]||[]).slice(0,3),...(PULL[lv]||[]).slice(0,3)];
  else strength = FULLBODY[lv]||FULLBODY.intermediate;
  const cardioArr = CARDIO[cardioType]||CARDIO.endurance;
  const duration = isRest ? 0 : {beginner:45,intermediate:60,advanced:75}[lv]||60;
  return {
    type:split, isRest, duration,
    warmup: WARMUP,
    strength,
    cardio: isRest ? [] : [cardioArr[dayIdx%cardioArr.length]],
    core: isRest ? [] : CORE,
    cooldown: COOLDOWN,
  };
};

const getMeals = (profile) => {
  const gk = profile.goal==="muscleGain" ? "muscleGain" : "fatLoss";
  const dk = profile.diet==="veg" ? "veg" : "nonveg";
  const m = (MEALS[gk]||MEALS.fatLoss)[dk]||MEALS.fatLoss.nonveg;
  return {
    breakfast: pickRand(m.breakfast),
    lunch: pickRand(m.lunch),
    dinner: pickRand(m.dinner),
    preworkout: {name:"Pre-Workout Fuel",cal:160,p:8,c:22,f:3,desc:"Banana + dates + black coffee"},
    postworkout: {name:"Post-Workout Recovery",cal:220,p:30,c:18,f:3,desc:"Whey protein shake + banana"},
  };
};

/* ── SHARED UI ── */
const Pill = ({label,color=T.accent,bg,style={}}) => (
  <span style={{display:"inline-flex",alignItems:"center",padding:"4px 11px",borderRadius:20,
    background:bg||color+"20",color,fontSize:12,fontWeight:600,...style}}>{label}</span>
);

const Card = ({children,style={},onClick}) => (
  <div onClick={onClick} style={{padding:18,borderRadius:20,background:T.surface,
    border:"1px solid "+T.border,cursor:onClick?"pointer":"default",...style}}>{children}</div>
);

const Label = ({children,color=T.accent}) => (
  <div style={{color,fontSize:11,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>{children}</div>
);

const BigTitle = ({children,style={}}) => (
  <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,color:T.text,letterSpacing:1.5,lineHeight:1,...style}}>{children}</div>
);

const ProgBar = ({value,max,color=T.accent,height=5}) => (
  <div style={{height,borderRadius:height/2,background:T.border,overflow:"hidden"}}>
    <div style={{height:"100%",width:Math.min((value/max)*100,100)+"%",background:color,borderRadius:height/2,transition:"width 0.6s ease"}}/>
  </div>
);

const SliderField = ({label,unit,value,min,max,onChange}) => (
  <div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
      <span style={{color:T.t2,fontSize:13}}>{label}</span>
      <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:T.accent}}>{value}<span style={{fontSize:13,marginLeft:2,color:T.muted}}>{unit}</span></span>
    </div>
    <input type="range" min={min} max={max} value={value} onChange={e=>onChange(Number(e.target.value))}
      style={{width:"100%",accentColor:T.accent,cursor:"pointer"}}/>
    <div style={{display:"flex",justifyContent:"space-between",color:T.muted,fontSize:11,marginTop:4}}>
      <span>{min}{unit}</span><span>{max}{unit}</span>
    </div>
  </div>
);

/* ── ONBOARDING ── */
const Onboarding = ({onComplete}) => {
  const [step,setStep] = useState(0);
  const [d,setD] = useState({name:"",age:25,gender:"male",weight:75,height:175,level:"intermediate",goal:"muscleGain",location:"gym",diet:"nonveg"});

  const bmi = calcBMI(d.weight,d.height);
  const bmiCat = getBMICat(bmi);
  const bmr = calcBMR(d.weight,d.height,d.age,d.gender);
  const tdee = calcTDEE(bmr,d.level);
  const target = calcTarget(tdee,d.goal);

  const steps = [
    {title:"WHO ARE YOU?",sub:"Let's build your personalized fitness blueprint",content:(
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div>
          <div style={{color:T.t2,fontSize:13,marginBottom:8}}>Your Name</div>
          <input value={d.name} onChange={e=>setD({...d,name:e.target.value})} placeholder="Enter your name..."
            style={{width:"100%",padding:"15px 18px",borderRadius:14,border:"1.5px solid "+T.border2,
              background:T.s2,color:T.text,fontSize:16}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <div>
            <div style={{color:T.t2,fontSize:13,marginBottom:8}}>Age</div>
            <input type="number" value={d.age} onChange={e=>setD({...d,age:Number(e.target.value)})} min={16} max={80}
              style={{width:"100%",padding:"14px 16px",borderRadius:14,border:"1.5px solid "+T.border2,background:T.s2,color:T.text,fontSize:16}}/>
          </div>
          <div>
            <div style={{color:T.t2,fontSize:13,marginBottom:8}}>Gender</div>
            <div style={{display:"flex",gap:8,height:50}}>
              {["male","female"].map(g=>(
                <button key={g} onClick={()=>setD({...d,gender:g})} style={{
                  flex:1,borderRadius:14,border:"1.5px solid "+(d.gender===g?T.accent:T.border2),
                  background:d.gender===g?T.accentD:T.s2,color:d.gender===g?T.accent:T.muted,
                  fontWeight:600,fontSize:13,cursor:"pointer",textTransform:"capitalize"}}>
                  {g==="male"?"♂ Male":"♀ Female"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )},
    {title:"YOUR BODY",sub:"We'll calculate your exact calorie & macro targets",content:(
      <div style={{display:"flex",flexDirection:"column",gap:22}}>
        <SliderField label="Weight" unit="kg" value={d.weight} min={40} max={150} onChange={v=>setD({...d,weight:v})}/>
        <SliderField label="Height" unit="cm" value={d.height} min={140} max={220} onChange={v=>setD({...d,height:v})}/>
        <div style={{padding:18,borderRadius:16,background:T.accentD,border:"1px solid "+T.accentB,textAlign:"center"}}>
          <div style={{color:T.muted,fontSize:12,marginBottom:4}}>YOUR BMI</div>
          <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:56,color:T.text,lineHeight:1}}>{bmi}</div>
          <div style={{color:bmiCat.color,fontWeight:700,fontSize:16,marginTop:4}}>{bmiCat.label}</div>
        </div>
      </div>
    )},
    {title:"FITNESS LEVEL",sub:"Be honest — your plan depends on this",content:(
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {[
          {k:"beginner",label:"Beginner",desc:"Less than 6 months training",emoji:"🌱"},
          {k:"intermediate",label:"Intermediate",desc:"6 months to 2 years",emoji:"⚡"},
          {k:"advanced",label:"Advanced",desc:"2+ years consistent training",emoji:"🔥"},
        ].map(l=>(
          <button key={l.k} onClick={()=>setD({...d,level:l.k})} style={{
            padding:18,borderRadius:16,border:"1.5px solid "+(d.level===l.k?T.accent:T.border),
            background:d.level===l.k?T.accentD:T.surface,cursor:"pointer",
            display:"flex",alignItems:"center",gap:14,textAlign:"left",width:"100%"}}>
            <span style={{fontSize:30}}>{l.emoji}</span>
            <div style={{flex:1}}>
              <div style={{color:T.text,fontWeight:700,fontSize:16}}>{l.label}</div>
              <div style={{color:T.muted,fontSize:13}}>{l.desc}</div>
            </div>
            {d.level===l.k&&<div style={{width:22,height:22,borderRadius:"50%",background:T.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",flexShrink:0}}>✓</div>}
          </button>
        ))}
      </div>
    )},
    {title:"YOUR GOAL",sub:"What's driving you to train?",content:(
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {[
          {k:"fatLoss",label:"Fat Loss",desc:"Burn fat & get lean",emoji:"🔥",color:T.accent},
          {k:"muscleGain",label:"Muscle Gain",desc:"Build size & mass",emoji:"💪",color:T.purple},
          {k:"strength",label:"Strength",desc:"Get stronger, lift more",emoji:"🏋️",color:T.yellow},
          {k:"endurance",label:"Endurance",desc:"Cardio & stamina",emoji:"🏃",color:T.teal},
          {k:"maintenance",label:"Maintenance",desc:"Stay fit & healthy",emoji:"⚖️",color:T.blue},
        ].map(g=>(
          <button key={g.k} onClick={()=>setD({...d,goal:g.k})} style={{
            padding:14,borderRadius:16,border:"1.5px solid "+(d.goal===g.k?g.color:T.border),
            background:d.goal===g.k?g.color+"18":T.surface,cursor:"pointer",
            display:"flex",alignItems:"center",gap:12,textAlign:"left",width:"100%"}}>
            <span style={{fontSize:24}}>{g.emoji}</span>
            <div style={{flex:1}}>
              <div style={{color:T.text,fontWeight:700}}>{g.label}</div>
              <div style={{color:T.muted,fontSize:12}}>{g.desc}</div>
            </div>
            {d.goal===g.k&&<div style={{width:18,height:18,borderRadius:"50%",background:g.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff",flexShrink:0}}>✓</div>}
          </button>
        ))}
      </div>
    )},
    {title:"FINAL SETUP",sub:"Almost there — two quick preferences",content:(
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div>
          <div style={{color:T.t2,fontSize:13,marginBottom:10}}>Training Location</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[{k:"gym",e:"🏋️",t:"Gym",dd:"Full equipment"},{k:"home",e:"🏠",t:"Home",dd:"Bodyweight only"}].map(l=>(
              <button key={l.k} onClick={()=>setD({...d,location:l.k})} style={{
                padding:18,borderRadius:16,border:"1.5px solid "+(d.location===l.k?T.accent:T.border),
                background:d.location===l.k?T.accentD:T.surface,cursor:"pointer",textAlign:"center",width:"100%"}}>
                <div style={{fontSize:28}}>{l.e}</div>
                <div style={{color:T.text,fontWeight:700,marginTop:6}}>{l.t}</div>
                <div style={{color:T.muted,fontSize:12}}>{l.dd}</div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div style={{color:T.t2,fontSize:13,marginBottom:10}}>Diet Preference</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[{k:"veg",e:"🌱",t:"Vegetarian",dd:"Plant-based"},{k:"nonveg",e:"🍗",t:"Non-Veg",dd:"Includes meat & eggs"}].map(dd=>(
              <button key={dd.k} onClick={()=>setD({...d,diet:dd.k})} style={{
                padding:18,borderRadius:16,border:"1.5px solid "+(d.diet===dd.k?T.teal:T.border),
                background:d.diet===dd.k?T.tealD:T.surface,cursor:"pointer",textAlign:"center",width:"100%"}}>
                <div style={{fontSize:28}}>{dd.e}</div>
                <div style={{color:T.text,fontWeight:700,marginTop:6}}>{dd.t}</div>
                <div style={{color:T.muted,fontSize:12}}>{dd.dd}</div>
              </button>
            ))}
          </div>
        </div>
        <div style={{padding:16,borderRadius:16,background:T.accentD,border:"1px solid "+T.accentB}}>
          <div style={{color:T.accent,fontWeight:700,marginBottom:12}}>📊 Your Daily Targets</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {[
              {l:"Calories",v:target+" kcal"},
              {l:"Protein",v:Math.round(d.weight*2.2)+"g"},
              {l:"BMI",v:bmi},
            ].map(s=>(
              <div key={s.l} style={{padding:"10px 12px",borderRadius:12,background:T.surface,textAlign:"center"}}>
                <div style={{color:T.muted,fontSize:11}}>{s.l}</div>
                <div style={{color:T.text,fontWeight:700,fontSize:14,marginTop:2}}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )},
  ];

  const canContinue = step===0 ? d.name.trim().length>0 : true;

  return (
    <div style={{height:"100%",background:T.bg,display:"flex",flexDirection:"column",padding:"0 22px",fontFamily:"Outfit,sans-serif",overflowY:"auto"}}>
      <div style={{paddingTop:48}}>
        <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:50,color:T.accent,letterSpacing:3,lineHeight:1}}>FIT<span style={{color:T.text}}>AI</span></div>
        <div style={{color:T.muted,fontSize:13,marginTop:2}}>Your Elite AI Personal Trainer</div>
      </div>
      <div style={{display:"flex",gap:6,margin:"22px 0"}}>
        {steps.map((_,i)=>(
          <div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=step?T.accent:T.border,transition:"background 0.3s"}}/>
        ))}
      </div>
      <div style={{flex:1,overflowY:"auto",paddingRight:4}}>
        <Label>{`STEP ${step+1} OF ${steps.length}`}</Label>
        <BigTitle style={{marginBottom:6,fontSize:32}}>{steps[step].title}</BigTitle>
        <div style={{color:T.muted,fontSize:14,marginBottom:24}}>{steps[step].sub}</div>
        {steps[step].content}
      </div>
      <div style={{paddingBottom:36,paddingTop:16}}>
        <button onClick={()=>{ if(step<steps.length-1) setStep(step+1); else onComplete(d); }}
          disabled={!canContinue}
          style={{width:"100%",padding:"17px",borderRadius:16,border:"none",
            background:canContinue?T.accent:T.s3,color:T.text,
            fontWeight:800,fontSize:17,cursor:canContinue?"pointer":"not-allowed",transition:"all 0.2s"}}>
          {step<steps.length-1 ? "Continue →" : "🚀 Launch My Fitness Plan"}
        </button>
        {step>0&&(
          <button onClick={()=>setStep(step-1)} style={{width:"100%",padding:"13px",marginTop:8,
            border:"none",background:"transparent",color:T.muted,fontWeight:600,fontSize:14,cursor:"pointer"}}>← Back</button>
        )}
      </div>
    </div>
  );
};

/* ── DASHBOARD ── */
const Dashboard = ({profile,workout,meals,water,setWater,setView}) => {
  const bmr = calcBMR(profile.weight,profile.height,profile.age,profile.gender);
  const tdee = calcTDEE(bmr,profile.level);
  const target = calcTarget(tdee,profile.goal);
  const totalCal = meals ? [meals.breakfast,meals.lunch,meals.dinner].reduce((s,m)=>s+(m?.cal||0),0) : 0;
  const hour = new Date().getHours();
  const greeting = hour<12?"Morning":hour<17?"Afternoon":"Evening";
  const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const today = new Date().getDay();
  const goalLabel = {fatLoss:"Fat Loss",muscleGain:"Muscle Gain",strength:"Strength",endurance:"Endurance",maintenance:"Maintenance"}[profile.goal]||profile.goal;

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div>
            <div style={{color:T.muted,fontSize:14,marginBottom:3}}>Good {greeting} 👋</div>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:34,color:T.text,letterSpacing:1,lineHeight:1}}>{profile.name||"Athlete"}</div>
            <Pill label={goalLabel} style={{marginTop:8}}/>
          </div>
          <div style={{width:50,height:50,borderRadius:"50%",background:"linear-gradient(135deg,"+T.accent+",#ff7700)",
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,border:"2px solid "+T.accentB}}>
            {profile.gender==="female"?"👩":"👨"}
          </div>
        </div>
        <div style={{display:"flex",gap:6,paddingBottom:22}}>
          {dayNames.map((d,i)=>(
            <div key={d} style={{flex:1,textAlign:"center"}}>
              <div style={{fontSize:10,color:T.muted,marginBottom:5}}>{d[0]}</div>
              <div style={{aspectRatio:"1",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",
                background:i===today?T.accent:i<today?T.tealD:T.s2,
                border:"1px solid "+(i===today?T.accent:i<today?T.teal+"55":T.border)}}>
                <span style={{fontSize:9,color:i===today?T.text:i<today?T.teal:T.muted}}>{i<today?"✓":i===today?"▶":""}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{padding:"0 22px",display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:10,marginBottom:18}}>
        {[
          {icon:"🔥",value:"7",unit:" day",label:"Streak",color:T.accent},
          {icon:"⚖️",value:profile.weight,unit:"kg",label:"Weight",color:T.teal},
          {icon:"📊",value:calcBMI(profile.weight,profile.height),unit:"",label:"BMI",color:T.purple},
          {icon:"💧",value:water.toFixed(1),unit:"L",label:"Water",color:T.blue},
        ].map(s=>(
          <div key={s.label} style={{padding:"14px 8px",borderRadius:16,background:T.surface,border:"1px solid "+T.border,textAlign:"center"}}>
            <div style={{fontSize:18,marginBottom:4}}>{s.icon}</div>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:22,color:s.color,lineHeight:1}}>{s.value}<span style={{fontSize:11,color:T.muted}}>{s.unit}</span></div>
            <div style={{fontSize:10,color:T.muted,marginTop:3,fontWeight:500}}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{padding:"0 22px",marginBottom:18}}>
        <div onClick={()=>setView("workout")} style={{borderRadius:22,overflow:"hidden",cursor:"pointer",
          background:"linear-gradient(135deg,#1a0800,#2d1200,#1a0400)",border:"1.5px solid "+T.accentB}}>
          <div style={{padding:22}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
              <div>
                <Label>TODAY'S SESSION</Label>
                <BigTitle style={{fontSize:38}}>{workout.isRest?"REST DAY":(workout.type+" DAY").toUpperCase()}</BigTitle>
              </div>
              <div style={{width:56,height:56,borderRadius:"50%",background:T.accentD,border:"2px solid "+T.accent,
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>
                {workout.isRest?"😴":"🔥"}
              </div>
            </div>
            {!workout.isRest&&(
              <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
                {["⏱ "+workout.duration+" min","💪 "+workout.strength.length+" exercises","📍 "+(profile.location==="gym"?"Gym":"Home")].map(t=>(
                  <Pill key={t} label={t}/>
                ))}
              </div>
            )}
            <button style={{width:"100%",padding:"15px",borderRadius:14,background:T.accent,border:"none",
              color:T.text,fontWeight:800,fontSize:15,cursor:"pointer"}}>
              {workout.isRest?"View Recovery Plan →":"Start Session →"}
            </button>
          </div>
        </div>
      </div>

      <div style={{padding:"0 22px",marginBottom:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <BigTitle style={{fontSize:20}}>TODAY'S NUTRITION</BigTitle>
          <button onClick={()=>setView("diet")} style={{color:T.accent,fontSize:13,fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>View Plan →</button>
        </div>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:10}}>
            <div>
              <div style={{color:T.muted,fontSize:12,marginBottom:2}}>Calories Tracked</div>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:34,color:T.text}}>{totalCal}<span style={{fontSize:13,color:T.muted}}>/{target} kcal</span></div>
            </div>
            <div style={{color:totalCal<=target?T.teal:T.accent,fontWeight:700,fontSize:12}}>{Math.round((totalCal/target)*100)}% of goal</div>
          </div>
          <ProgBar value={totalCal} max={target} color={totalCal<=target?T.teal:T.accent} height={6}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:14}}>
            {[
              {l:"Protein",v:Math.round(profile.weight*2.2),c:T.accent},
              {l:"Carbs",v:Math.round(target*0.45/4),c:T.purple},
              {l:"Fats",v:Math.round(target*0.25/9),c:T.yellow},
            ].map(m=>(
              <div key={m.l} style={{padding:"10px 12px",borderRadius:12,background:T.s2,textAlign:"center"}}>
                <div style={{color:m.c,fontFamily:"'Bebas Neue',cursive",fontSize:20}}>{m.v}g</div>
                <div style={{color:T.muted,fontSize:11,marginTop:2}}>{m.l} target</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{padding:"0 22px",marginBottom:18}}>
        <Card style={{background:"linear-gradient(135deg,#040d18,#071428)",border:"1px solid "+T.blue+"44"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <BigTitle style={{fontSize:20,color:T.blue}}>💧 HYDRATION</BigTitle>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:T.blue}}>{water.toFixed(1)}L<span style={{fontSize:12,color:T.muted}}>/3L</span></div>
          </div>
          <ProgBar value={water} max={3} color={T.blue} height={6}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(8,1fr)",gap:6,marginTop:14}}>
            {Array.from({length:8},(_,i)=>i).map(i=>(
              <button key={i} onClick={()=>setWater(Math.min(4,water+0.25))} style={{
                aspectRatio:"1",borderRadius:8,border:"1px solid "+(water>=(i+1)*0.375?T.blue:T.border),
                background:water>=(i+1)*0.375?T.blueD:T.s2,cursor:"pointer",fontSize:12,
                display:"flex",alignItems:"center",justifyContent:"center",color:water>=(i+1)*0.375?T.blue:T.muted}}>💧</button>
            ))}
          </div>
          <div style={{color:T.muted,fontSize:11,textAlign:"center",marginTop:8}}>Tap to log 250ml</div>
        </Card>
      </div>

      <div style={{padding:"0 22px"}}>
        <BigTitle style={{fontSize:20,marginBottom:14}}>QUICK ACCESS</BigTitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[
            {v:"coach",icon:"🤖",label:"AI Coach",desc:"Real-time training advice",color:T.purple},
            {v:"progress",icon:"📈",label:"Progress",desc:"Track your results",color:T.teal},
            {v:"diet",icon:"🥗",label:"Diet Plan",desc:"Full nutrition guide",color:T.accent},
            {v:"tools",icon:"🛠️",label:"Tools",desc:"BMI, supplements & more",color:T.yellow},
          ].map(a=>(
            <button key={a.v} onClick={()=>setView(a.v)} style={{
              padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border,
              textAlign:"left",cursor:"pointer",display:"flex",flexDirection:"column",gap:8,width:"100%"}}>
              <div style={{fontSize:26}}>{a.icon}</div>
              <div style={{color:a.color,fontWeight:700,fontSize:15}}>{a.label}</div>
              <div style={{color:T.muted,fontSize:12}}>{a.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── WORKOUT ── */
const WorkoutScreen = ({workout,profile}) => {
  const [section,setSection] = useState("warmup");
  const [done,setDone] = useState(new Set());
  const [timer,setTimer] = useState(0);
  const timerRef = useRef(null);

  useEffect(()=>{
    if(timer>0){
      timerRef.current = setInterval(()=>setTimer(t=>{ if(t<=1){ clearInterval(timerRef.current); return 0; } return t-1; }),1000);
    }
    return ()=>clearInterval(timerRef.current);
  },[timer]);

  const sectionDefs = [
    {k:"warmup",l:"Warm-Up",icon:"🔥"},
    {k:"strength",l:"Strength",icon:"💪"},
    {k:"cardio",l:"Cardio",icon:"🏃"},
    {k:"core",l:"Core",icon:"⚡"},
    {k:"cooldown",l:"Cool-Down",icon:"🧘"},
  ].filter(s=>(workout[s.k]||[]).length>0);

  const current = workout[section]||[];
  const total = sectionDefs.reduce((a,s)=>a+(workout[s.k]||[]).length,0);

  if(workout.isRest) return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 24px"}}>
        <Label color={T.teal}>REST & RECOVERY</Label>
        <BigTitle style={{fontSize:40}}>REST DAY 😴</BigTitle>
        <div style={{color:T.muted,fontSize:14,marginTop:8}}>Recovery is where the magic happens. Trust the process.</div>
      </div>
      <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
        {[
          {t:"🚶 Active Recovery",items:["Light 20-min walk or yoga","Swimming at easy pace","Mobility drills & stretching","Foam rolling 15 min"]},
          {t:"🥗 Nutrition on Rest Days",items:["Still hit your protein targets","Reduce carbs slightly","Prioritize anti-inflammatory foods","Berries, turmeric, leafy greens"]},
          {t:"😴 Sleep & Recovery",items:["Target 8-9 hours sleep","Sleep before midnight","Cold shower or ice bath","Magnesium supplement before bed"]},
        ].map(s=>(
          <Card key={s.t}>
            <div style={{color:T.teal,fontWeight:700,fontSize:15,marginBottom:12}}>{s.t}</div>
            {s.items.map(item=>(
              <div key={item} style={{color:T.t2,fontSize:14,marginBottom:8,paddingLeft:12,borderLeft:"2px solid "+T.teal+"44"}}>{item}</div>
            ))}
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <div style={{padding:"48px 22px 14px",flexShrink:0}}>
        <Label>TODAY'S SESSION</Label>
        <BigTitle style={{fontSize:36}}>{workout.type.toUpperCase()} DAY</BigTitle>
        <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
          <Pill label={"⏱ "+workout.duration+" min"}/>
          <Pill label={"💪 "+total+" exercises"} color={T.purple}/>
          <Pill label={profile.level} color={T.teal}/>
        </div>
        <div style={{marginTop:14}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{color:T.muted,fontSize:12}}>{done.size} / {total} completed</span>
            <span style={{color:T.teal,fontSize:12,fontWeight:600}}>{Math.round((done.size/Math.max(1,total))*100)}%</span>
          </div>
          <ProgBar value={done.size} max={total} color={T.teal} height={4}/>
        </div>
      </div>

      <div style={{padding:"10px 22px",overflowX:"auto",flexShrink:0}}>
        <div style={{display:"flex",gap:8,width:"max-content"}}>
          {sectionDefs.map(s=>(
            <button key={s.k} onClick={()=>setSection(s.k)} style={{
              padding:"8px 14px",borderRadius:22,border:"1px solid "+(section===s.k?T.accent:T.border),
              background:section===s.k?T.accentD:T.s2,color:section===s.k?T.accent:T.muted,
              fontWeight:600,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap"}}>
              {s.icon} {s.l}
            </button>
          ))}
        </div>
      </div>

      {timer>0&&(
        <div style={{margin:"0 22px 12px",padding:"12px 18px",borderRadius:16,
          background:T.purpleD,border:"1px solid "+T.purple+"44",
          display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{color:T.muted,fontSize:11}}>REST TIMER</div>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,color:T.text}}>
              {Math.floor(timer/60)}:{String(timer%60).padStart(2,"0")}
            </div>
          </div>
          <button onClick={()=>{ clearInterval(timerRef.current); setTimer(0); }} style={{
            padding:"8px 14px",borderRadius:10,border:"1px solid "+T.border,
            background:T.s2,color:T.muted,fontSize:13,cursor:"pointer"}}>Skip</button>
        </div>
      )}

      <div style={{flex:1,overflowY:"auto",padding:"0 22px 20px",display:"flex",flexDirection:"column",gap:12}}>
        {current.map((ex,i)=>{
          const key = section+"-"+i;
          const isDone = done.has(key);
          return (
            <div key={key} style={{padding:18,borderRadius:18,border:"1.5px solid "+(isDone?T.teal:T.border),
              background:isDone?T.tealD:T.surface,transition:"all 0.3s"}}>
              <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                <span style={{fontSize:24,flexShrink:0}}>{ex.icon||"💪"}</span>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:15,color:isDone?T.teal:T.text,marginBottom:6}}>{ex.name}</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:6}}>
                    {ex.sets&&<Pill label={ex.sets+" sets"}/>}
                    {ex.reps&&<Pill label={ex.reps+" reps"} color={T.t2} bg={T.s2}/>}
                    {(ex.dur||ex.duration)&&<Pill label={"⏱ "+(ex.dur||ex.duration)} color={T.purple}/>}
                    {ex.cal&&<Pill label={ex.cal} color={T.yellow}/>}
                  </div>
                  {ex.muscle&&<div style={{color:T.muted,fontSize:12}}>🎯 {ex.muscle}</div>}
                  {ex.tip&&<div style={{color:T.yellow,fontSize:12,marginTop:4}}>💡 {ex.tip}</div>}
                  {ex.desc&&<div style={{color:T.muted,fontSize:12,marginTop:4}}>{ex.desc}</div>}
                </div>
                <button onClick={()=>{
                  const n = new Set(done);
                  if(isDone){ n.delete(key); setDone(n); }
                  else { n.add(key); setDone(n); clearInterval(timerRef.current); setTimer(90); }
                }} style={{
                  width:36,height:36,borderRadius:"50%",flexShrink:0,cursor:"pointer",
                  border:"2px solid "+(isDone?T.teal:T.border2),background:isDone?T.teal:T.s2,
                  color:isDone?"#000":T.muted,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {isDone?"✓":""}
                </button>
              </div>
            </div>
          );
        })}
        {done.size>=total&&total>0&&(
          <div style={{padding:22,borderRadius:18,background:T.tealD,border:"1px solid "+T.teal,textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:34,color:T.teal,marginBottom:6}}>🎉 SESSION COMPLETE!</div>
            <div style={{color:T.t2,fontSize:14}}>Outstanding work! Recover well.</div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ── DIET ── */
const DietScreen = ({meals,profile}) => {
  const bmr = calcBMR(profile.weight,profile.height,profile.age,profile.gender);
  const tdee = calcTDEE(bmr,profile.level);
  const target = calcTarget(tdee,profile.goal);
  const proteinTarget = Math.round(profile.weight*2.2);
  const carbsTarget = Math.round(target*0.45/4);
  const fatsTarget = Math.round(target*0.25/9);

  const mealRows = meals ? [
    {l:"Breakfast",time:"7:00 AM",icon:"🌅",data:meals.breakfast},
    {l:"Pre-Workout",time:"10:00 AM",icon:"⚡",data:meals.preworkout},
    {l:"Lunch",time:"1:00 PM",icon:"☀️",data:meals.lunch},
    {l:"Post-Workout",time:"4:30 PM",icon:"💪",data:meals.postworkout},
    {l:"Dinner",time:"7:30 PM",icon:"🌙",data:meals.dinner},
  ] : [];

  const totals = mealRows.reduce((a,m)=>({cal:a.cal+(m.data?.cal||0),p:a.p+(m.data?.p||0),c:a.c+(m.data?.c||0),f:a.f+(m.data?.f||0)}),{cal:0,p:0,c:0,f:0});

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 20px"}}>
        <Label color={T.teal}>NUTRITION PLAN</Label>
        <BigTitle>TODAY'S DIET</BigTitle>
        <div style={{color:T.muted,fontSize:14,marginTop:8}}>
          {profile.diet==="veg"?"🌱 Vegetarian":"🍗 Non-Vegetarian"} • {profile.goal==="muscleGain"?"Muscle Gain":"Fat Loss"} Protocol
        </div>
      </div>
      <div style={{padding:"0 22px",marginBottom:18}}>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:10}}>
            <div>
              <div style={{color:T.muted,fontSize:12}}>Daily Calories</div>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,color:T.text}}>{totals.cal}<span style={{fontSize:13,color:T.muted}}>/{target}</span></div>
            </div>
            <div style={{color:totals.cal<=target?T.teal:T.accent,fontWeight:700}}>{totals.cal<=target?"✓ On Track":"Over Budget"}</div>
          </div>
          <ProgBar value={totals.cal} max={target} color={totals.cal<=target?T.teal:T.accent} height={8}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:16}}>
            {[{l:"Protein",v:totals.p,t:proteinTarget,c:T.accent},{l:"Carbs",v:totals.c,t:carbsTarget,c:T.purple},{l:"Fats",v:totals.f,t:fatsTarget,c:T.yellow}].map(m=>(
              <div key={m.l} style={{padding:12,borderRadius:14,background:T.s2}}>
                <div style={{color:m.c,fontFamily:"'Bebas Neue',cursive",fontSize:20}}>{m.v}g</div>
                <div style={{color:T.muted,fontSize:11}}>{m.l}</div>
                <ProgBar value={m.v} max={m.t} color={m.c} height={3}/>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:12}}>
        {mealRows.map(meal=>meal.data&&(
          <div key={meal.l} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  <span style={{fontSize:18}}>{meal.icon}</span>
                  <span style={{fontWeight:700,color:T.text}}>{meal.l}</span>
                  <span style={{color:T.muted,fontSize:12}}>{meal.time}</span>
                </div>
                <div style={{color:T.t2,fontWeight:600,fontSize:15}}>{meal.data.name}</div>
                <div style={{color:T.muted,fontSize:13,marginTop:2}}>{meal.data.desc}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:T.accent}}>{meal.data.cal}</div>
                <div style={{color:T.muted,fontSize:11}}>kcal</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {[{l:"P: "+meal.data.p+"g",c:T.accent},{l:"C: "+meal.data.c+"g",c:T.purple},{l:"F: "+meal.data.f+"g",c:T.yellow}].map(m=>(
                <Pill key={m.l} label={m.l} color={m.c}/>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── AI COACH ── */
const CoachScreen = ({profile}) => {
  const [msgs,setMsgs] = useState([{role:"assistant",content:"Hey "+profile.name+"! 💪 I'm your AI Fitness Coach — trainer, nutritionist, and performance specialist in one.\n\nI know your profile: "+profile.level+" level, aiming for "+profile.goal?.replace(/([A-Z])/g," $1").toLowerCase()+", training at the "+profile.location+".\n\nAsk me anything — workouts, nutrition, form, supplements, plateau-breaking, or motivation. I'm here 24/7!"}]);
  const [input,setInput] = useState("");
  const [loading,setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(()=>{ bottomRef.current?.scrollIntoView({behavior:"smooth"}); },[msgs]);

  const suggestions = ["How do I break a plateau?","Best pre-workout meal?","Is creatine safe?","Should I do cardio on rest days?","How to improve my squat?","Fix my recovery"];

  const send = async (text) => {
    const msg = text||input;
    if(!msg.trim()||loading) return;
    setMsgs(p=>[...p,{role:"user",content:msg}]);
    setInput("");
    setLoading(true);
    try {
      const bmr = calcBMR(profile.weight,profile.height,profile.age,profile.gender);
      const tdee = calcTDEE(bmr,profile.level);
      const target = calcTarget(tdee,profile.goal);
      const system = `You are an elite AI fitness coach — certified personal trainer (CPT), nutritionist, and sports performance specialist. You are personally coaching:
Name: ${profile.name}, Age: ${profile.age}, Gender: ${profile.gender}
Stats: ${profile.weight}kg, ${profile.height}cm, BMI: ${calcBMI(profile.weight,profile.height)}
Training: ${profile.level} level, Goal: ${profile.goal}, Location: ${profile.location}
Diet: ${profile.diet==="veg"?"Vegetarian":"Non-Vegetarian"}, Daily target: ${target} kcal, Protein: ${Math.round(profile.weight*2.2)}g

Give motivating, direct, evidence-based advice. Be specific with numbers. Address the athlete by name. Keep responses practical and under 5 paragraphs.`;

      const history = msgs.slice(1).map(m=>({role:m.role,content:m.content}));
      history.push({role:"user",content:msg});
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system,messages:history})
      });
      const data = await res.json();
      const reply = data.content?.map(b=>b.type==="text"?b.text:"").join("")||"Connection error. Try again!";
      setMsgs(p=>[...p,{role:"assistant",content:reply}]);
    } catch {
      setMsgs(p=>[...p,{role:"assistant",content:"⚠️ Network error. Please try again!"}]);
    } finally { setLoading(false); }
  };

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <div style={{padding:"48px 22px 16px",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:54,height:54,borderRadius:"50%",background:"linear-gradient(135deg,"+T.purple+","+T.accent+")",
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>🤖</div>
          <div>
            <BigTitle style={{fontSize:26}}>AI COACH</BigTitle>
            <div style={{display:"flex",alignItems:"center",gap:6,marginTop:2}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:T.teal}}/>
              <span style={{color:T.teal,fontSize:12,fontWeight:500}}>Active — Always on</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"6px 22px",display:"flex",flexDirection:"column",gap:14}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",gap:10,alignItems:"flex-end"}}>
            {m.role==="assistant"&&(
              <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,"+T.purple+","+T.accent+")",
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>🤖</div>
            )}
            <div style={{
              maxWidth:"80%",padding:"13px 16px",
              borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",
              background:m.role==="user"?"linear-gradient(135deg,"+T.accent+",#ff6600)":T.surface,
              border:m.role==="assistant"?"1px solid "+T.border:"none",
              color:T.text,fontSize:14,lineHeight:1.65,whiteSpace:"pre-wrap"}}>
              {m.content}
            </div>
          </div>
        ))}
        {loading&&(
          <div style={{display:"flex",gap:10,alignItems:"flex-end"}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,"+T.purple+","+T.accent+")",
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🤖</div>
            <div style={{padding:"13px 18px",borderRadius:"18px 18px 18px 4px",background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",gap:5}}>
                {[0,1,2].map(i=>(
                  <div key={i} style={{width:8,height:8,borderRadius:"50%",background:T.accent,
                    animation:"pulse 1.2s ease-in-out "+(i*0.22)+"s infinite"}}/>
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {msgs.length<=2&&(
        <div style={{padding:"8px 16px",overflowX:"auto",flexShrink:0}}>
          <div style={{display:"flex",gap:8,width:"max-content"}}>
            {suggestions.map(s=>(
              <button key={s} onClick={()=>send(s)} style={{
                padding:"8px 14px",borderRadius:20,border:"1px solid "+T.border,background:T.s2,
                color:T.t2,fontSize:12,cursor:"pointer",whiteSpace:"nowrap"}}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div style={{padding:"12px 16px 88px",background:T.surface,borderTop:"1px solid "+T.border,flexShrink:0}}>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{flex:1,background:T.s2,borderRadius:24,border:"1px solid "+T.border2,padding:"12px 18px"}}>
            <input value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); send(); } }}
              placeholder="Ask your coach anything..."
              style={{width:"100%",background:"transparent",border:"none",color:T.text,fontSize:15}}/>
          </div>
          <button onClick={()=>send()} disabled={!input.trim()||loading} style={{
            width:48,height:48,borderRadius:"50%",border:"none",
            cursor:input.trim()&&!loading?"pointer":"not-allowed",
            background:input.trim()&&!loading?T.accent:T.s3,
            fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:T.text}}>→</button>
        </div>
      </div>
    </div>
  );
};

/* ── PROGRESS ── */
const ProgressScreen = ({profile,progress,setProgress}) => {
  const [tab,setTab] = useState("overview");
  const [newWeight,setNewWeight] = useState("");

  const defaultLog = Array.from({length:7},(_,i)=>{
    const d=new Date(); d.setDate(d.getDate()-6+i);
    return {date:d.toLocaleDateString("en",{month:"short",day:"numeric"}),weight:parseFloat(profile.weight)+(i-3)*0.4};
  });
  const weightData = progress.weightLog?.length ? progress.weightLog : defaultLog;

  const strengthData = [
    {exercise:"Bench",kg:80,target:100},
    {exercise:"Squat",kg:100,target:140},
    {exercise:"Deadlift",kg:120,target:160},
    {exercise:"OHP",kg:55,target:75},
  ];

  const radarData = [
    {sub:"Strength",val:72},{sub:"Cardio",val:65},{sub:"Flexibility",val:55},
    {sub:"Nutrition",val:80},{sub:"Recovery",val:70},{sub:"Consistency",val:85},
  ];

  const addWeight = () => {
    if(!newWeight) return;
    const entry = {date:new Date().toLocaleDateString("en",{month:"short",day:"numeric"}),weight:parseFloat(newWeight)};
    setProgress(p=>({...p,weightLog:[...(p.weightLog||[]),entry]}));
    setNewWeight("");
  };

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 20px"}}>
        <Label color={T.teal}>YOUR JOURNEY</Label>
        <BigTitle>PROGRESS</BigTitle>
      </div>
      <div style={{padding:"0 22px 16px",display:"flex",gap:8}}>
        {[{k:"overview",l:"Overview"},{k:"weight",l:"Weight"},{k:"strength",l:"Strength"},{k:"weekly",l:"Report"}].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} style={{
            flex:1,padding:"10px 4px",borderRadius:12,border:"1px solid "+(tab===t.k?T.teal:T.border),
            background:tab===t.k?T.tealD:T.surface,color:tab===t.k?T.teal:T.muted,
            fontWeight:600,fontSize:12,cursor:"pointer"}}>
            {t.l}
          </button>
        ))}
      </div>

      {tab==="overview"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[
              {l:"Current Weight",v:profile.weight+" kg",c:T.teal,i:"⚖️"},
              {l:"BMI",v:calcBMI(profile.weight,profile.height),c:T.purple,i:"📊"},
              {l:"7-Day Streak",v:"7 days",c:T.accent,i:"🔥"},
              {l:"Workouts Done",v:"5 / 7",c:T.yellow,i:"✅"},
            ].map(s=>(
              <div key={s.l} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
                <div style={{fontSize:22,marginBottom:8}}>{s.i}</div>
                <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:s.c}}>{s.v}</div>
                <div style={{color:T.muted,fontSize:12,marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:T.text,marginBottom:14}}>FITNESS RADAR</div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={T.border}/>
                <PolarAngleAxis dataKey="sub" tick={{fill:T.muted,fontSize:12}}/>
                <Radar dataKey="val" stroke={T.accent} fill={T.accent} fillOpacity={0.2} strokeWidth={2}/>
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {tab==="weight"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:T.text,marginBottom:14}}>WEIGHT TREND</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weightData}>
                <XAxis dataKey="date" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} domain={["auto","auto"]} width={40}/>
                <Tooltip contentStyle={{background:T.s2,border:"1px solid "+T.border,borderRadius:12,color:T.text}}/>
                <Line type="monotone" dataKey="weight" stroke={T.teal} strokeWidth={3} dot={{fill:T.teal,r:4,strokeWidth:0}} activeDot={{r:6}}/>
              </LineChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:T.text,marginBottom:12}}>LOG WEIGHT</div>
            <div style={{display:"flex",gap:10}}>
              <input type="number" value={newWeight} onChange={e=>setNewWeight(e.target.value)} placeholder="kg"
                style={{flex:1,padding:"13px 16px",borderRadius:12,border:"1px solid "+T.border2,background:T.s2,color:T.text,fontSize:16}}/>
              <button onClick={addWeight} style={{padding:"13px 22px",borderRadius:12,background:T.teal,border:"none",color:"#000",fontWeight:700,cursor:"pointer",fontSize:15}}>Log</button>
            </div>
          </Card>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:T.text,marginBottom:12}}>HISTORY</div>
            {weightData.slice(-5).reverse().map((e,i,arr)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:i<arr.length-1?"1px solid "+T.border:"none"}}>
                <span style={{color:T.muted}}>{e.date}</span>
                <span style={{color:T.text,fontWeight:700}}>{Number(e.weight).toFixed(1)} kg</span>
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab==="strength"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:T.text,marginBottom:14}}>LIFTING STATS</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={strengthData} layout="vertical" barSize={12}>
                <XAxis type="number" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis dataKey="exercise" type="category" tick={{fill:T.t2,fontSize:13}} axisLine={false} tickLine={false} width={65}/>
                <Tooltip contentStyle={{background:T.s2,border:"1px solid "+T.border,borderRadius:12,color:T.text}}/>
                <Bar dataKey="kg" fill={T.accent} radius={[0,8,8,0]} name="Current (kg)"/>
              </BarChart>
            </ResponsiveContainer>
          </Card>
          {strengthData.map(s=>(
            <div key={s.exercise} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                <span style={{color:T.t2,fontWeight:600}}>{s.exercise}</span>
                <span><span style={{fontFamily:"'Bebas Neue',cursive",fontSize:24,color:T.accent}}>{s.kg}</span><span style={{color:T.muted,fontSize:13}}> / {s.target} kg</span></span>
              </div>
              <ProgBar value={s.kg} max={s.target} color={T.accent} height={5}/>
            </div>
          ))}
        </div>
      )}

      {tab==="weekly"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <div style={{padding:22,borderRadius:20,background:T.accentD,border:"1px solid "+T.accentB}}>
            <Label>WEEKLY FITNESS SCORE</Label>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:76,color:T.text,lineHeight:1}}>
              82<span style={{fontSize:22,color:T.muted}}>/100</span>
            </div>
            <div style={{color:T.teal,fontWeight:600,fontSize:14,marginTop:6}}>⬆ +5 points vs last week</div>
          </div>
          {[
            {l:"Workouts Completed",v:"5/6",score:83,c:T.teal,icon:"💪"},
            {l:"Nutrition Adherence",v:"85%",score:85,c:T.accent,icon:"🥗"},
            {l:"Sleep Quality",v:"7.5h avg",score:78,c:T.purple,icon:"😴"},
            {l:"Water Intake",v:"2.8L avg",score:80,c:T.blue,icon:"💧"},
          ].map(item=>(
            <div key={item.l} style={{padding:18,borderRadius:16,background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <span style={{fontSize:18}}>{item.icon}</span>
                  <span style={{color:T.t2,fontSize:14}}>{item.l}</span>
                </div>
                <span style={{color:item.c,fontWeight:700}}>{item.v}</span>
              </div>
              <ProgBar value={item.score} max={100} color={item.c} height={5}/>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── TOOLS ── */
const ToolsScreen = ({profile}) => {
  const [tab,setTab] = useState("bmi");
  const [bmiW,setBmiW] = useState(profile.weight);
  const [bmiH,setBmiH] = useState(profile.height);
  const bmi = calcBMI(bmiW,bmiH);
  const bmiCat = getBMICat(bmi);

  const supplements = [
    {name:"Whey Protein",timing:"Post-workout",dose:"25–30g",benefit:"Muscle repair & growth",icon:"🥤",color:T.accent},
    {name:"Creatine Monohydrate",timing:"Daily (any time)",dose:"3–5g",benefit:"Strength, power & muscle",icon:"⚡",color:T.purple},
    {name:"Caffeine / Pre-Workout",timing:"30 min pre-training",dose:"150–300mg",benefit:"Energy, focus, performance",icon:"☕",color:T.yellow},
    {name:"Omega-3 Fish Oil",timing:"With meals",dose:"2–3g EPA/DHA",benefit:"Recovery, joints, heart",icon:"🐟",color:T.teal},
    {name:"Vitamin D3 + K2",timing:"Morning with food",dose:"2000–4000 IU",benefit:"Hormones, bones, immunity",icon:"☀️",color:T.yellow},
    {name:"Magnesium Glycinate",timing:"Before bed",dose:"300–400mg",benefit:"Sleep quality, recovery",icon:"💊",color:T.purple},
  ];

  const bmr = calcBMR(bmiW,bmiH,profile.age,profile.gender);
  const tdee = calcTDEE(bmr,profile.level);

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 20px"}}>
        <Label color={T.yellow}>FITNESS TOOLS</Label>
        <BigTitle>TOOLKIT</BigTitle>
      </div>
      <div style={{padding:"0 22px 16px",display:"flex",gap:8}}>
        {[{k:"bmi",l:"BMI Calc"},{k:"supplements",l:"Supplements"},{k:"recovery",l:"Recovery"}].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} style={{
            flex:1,padding:"10px 4px",borderRadius:12,border:"1px solid "+(tab===t.k?T.yellow:T.border),
            background:tab===t.k?T.yellowD:T.surface,color:tab===t.k?T.yellow:T.muted,
            fontWeight:600,fontSize:12,cursor:"pointer"}}>
            {t.l}
          </button>
        ))}
      </div>

      {tab==="bmi"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:16}}>
          <Card>
            <BigTitle style={{fontSize:22,marginBottom:18}}>BMI CALCULATOR</BigTitle>
            <div style={{display:"flex",flexDirection:"column",gap:20}}>
              <SliderField label="Weight" unit="kg" value={bmiW} min={40} max={150} onChange={setBmiW}/>
              <SliderField label="Height" unit="cm" value={bmiH} min={140} max={220} onChange={setBmiH}/>
            </div>
            <div style={{marginTop:22,padding:22,borderRadius:18,textAlign:"center",background:bmiCat.color+"18",border:"1.5px solid "+bmiCat.color+"55"}}>
              <div style={{color:T.muted,fontSize:13,marginBottom:4}}>YOUR BMI</div>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:70,color:bmiCat.color,lineHeight:1}}>{bmi}</div>
              <div style={{color:bmiCat.color,fontWeight:700,fontSize:18,marginTop:6}}>{bmiCat.label}</div>
            </div>
          </Card>
          <Card>
            <BigTitle style={{fontSize:20,marginBottom:14}}>CALORIE TARGETS</BigTitle>
            {[{l:"BMR (Basal)",v:Math.round(bmr),c:T.muted},{l:"Maintenance (TDEE)",v:tdee,c:T.t2},{l:"Fat Loss",v:tdee-400,c:T.teal},{l:"Muscle Gain",v:tdee+300,c:T.accent}].map(r=>(
              <div key={r.l} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid "+T.border}}>
                <span style={{color:T.muted,fontSize:14}}>{r.l}</span>
                <span style={{color:r.c,fontWeight:700}}>{r.v} kcal</span>
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab==="supplements"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:12}}>
          <div style={{padding:14,borderRadius:14,background:T.accentD,border:"1px solid "+T.accentB,marginBottom:4}}>
            <div style={{color:T.accent,fontWeight:600,fontSize:13}}>💡 Evidence-based only. Consult your doctor before starting.</div>
          </div>
          {supplements.map(s=>(
            <div key={s.name} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                <div style={{fontSize:26,flexShrink:0}}>{s.icon}</div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                    <div style={{fontWeight:700,color:T.text,fontSize:15}}>{s.name}</div>
                    <Pill label={s.dose} color={s.color} style={{flexShrink:0}}/>
                  </div>
                  <div style={{color:T.muted,fontSize:12,marginTop:4}}>🕐 {s.timing}</div>
                  <div style={{color:T.t2,fontSize:13,marginTop:6}}>✓ {s.benefit}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==="recovery"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          {[
            {t:"😴 Sleep Optimization",c:T.purple,tips:["7–9 hours every night","Sleep between 10pm and 7am","Keep bedroom dark, cool (18–20°C)","Avoid screens 1 hour before bed","Magnesium 0.5mg before sleep"]},
            {t:"🧊 Cold Therapy",c:T.blue,tips:["Cold shower 2–5 min after training","Ice bath 10–15 min at 10–15°C","Reduces DOMS and inflammation","Improves CNS recovery","Use only after hard sessions"]},
            {t:"🧘 Active Recovery",c:T.teal,tips:["Yoga or mobility on rest days","Foam rolling 10–15 min","Light walk 20–30 min","Swimming — zero impact","Never fully sedentary on rest days"]},
          ].map(sec=>(
            <Card key={sec.t} style={{borderLeft:"3px solid "+sec.c}}>
              <div style={{color:sec.c,fontWeight:700,fontSize:15,marginBottom:14}}>{sec.t}</div>
              {sec.tips.map(tip=>(
                <div key={tip} style={{color:T.t2,fontSize:14,marginBottom:10,display:"flex",gap:10}}>
                  <span style={{color:sec.c,flexShrink:0}}>→</span>{tip}
                </div>
              ))}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── BOTTOM NAV ── */
const BottomNav = ({view,setView}) => {
  const tabs = [
    {k:"dashboard",icon:"🏠",l:"Home"},
    {k:"workout",icon:"💪",l:"Workout"},
    {k:"coach",icon:"🤖",l:"Coach"},
    {k:"diet",icon:"🥗",l:"Diet"},
    {k:"progress",icon:"📈",l:"Progress"},
  ];
  return (
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,
      background:"rgba(12,12,30,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid "+T.border,
      padding:"10px 8px 24px",display:"flex",justifyContent:"space-around",zIndex:100}}>
      {tabs.map(tab=>(
        <button key={tab.k} onClick={()=>setView(tab.k)} style={{
          display:"flex",flexDirection:"column",alignItems:"center",gap:3,
          border:"none",cursor:"pointer",padding:"6px 12px",borderRadius:14,
          background:view===tab.k?T.accentD:"transparent",transition:"background 0.2s",
          fontFamily:"Outfit,sans-serif"}}>
          <span style={{fontSize:20,opacity:view===tab.k?1:0.4,transition:"opacity 0.2s"}}>{tab.icon}</span>
          <span style={{fontSize:10,color:view===tab.k?T.accent:T.muted,fontWeight:view===tab.k?700:400,transition:"color 0.2s"}}>{tab.l}</span>
          {view===tab.k&&<div style={{width:14,height:2,borderRadius:2,background:T.accent}}/>}
        </button>
      ))}
    </div>
  );
};

/* ── MAIN APP ── */
export default function App() {
  const [profile,setProfile] = useState(null);
  const [view,setView] = useState("dashboard");
  const [workout,setWorkout] = useState(null);
  const [meals,setMeals] = useState(null);
  const [water,setWater] = useState(0.5);
  const [progress,setProgress] = useState({weightLog:[]});

  useEffect(()=>{
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `
      *{box-sizing:border-box;margin:0;padding:0}
      ::-webkit-scrollbar{width:2px}
      ::-webkit-scrollbar-thumb{background:#FF4D00;border-radius:2px}
      input,textarea,select,button{font-family:'Outfit',sans-serif;outline:none}
      input[type=range]{-webkit-appearance:none;appearance:none;height:4px;border-radius:2px;background:#1E1E38;cursor:pointer}
      input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#FF4D00;cursor:pointer}
      @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}
      @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    `;
    document.head.appendChild(style);
  },[]);

  const handleComplete = useCallback((data)=>{
    setProfile(data);
    setWorkout(getDayPlan(data, new Date().getDay()));
    setMeals(getMeals(data));
  },[]);

  const containerStyle = {
    background:T.bg,height:"100vh",fontFamily:"'Outfit',sans-serif",
    color:T.text,maxWidth:480,margin:"0 auto",position:"relative",overflow:"hidden",
    display:"flex",flexDirection:"column",
  };

  if(!profile) return (
    <div style={containerStyle}>
      <Onboarding onComplete={handleComplete}/>
    </div>
  );

  return (
    <div style={containerStyle}>
      <div style={{flex:1,overflow:"hidden",position:"relative"}}>
        {view==="dashboard" && <Dashboard profile={profile} workout={workout} meals={meals} water={water} setWater={setWater} setView={setView}/>}
        {view==="workout"   && <WorkoutScreen workout={workout} profile={profile}/>}
        {view==="diet"      && <DietScreen meals={meals} profile={profile}/>}
        {view==="coach"     && <CoachScreen profile={profile}/>}
        {view==="progress"  && <ProgressScreen profile={profile} progress={progress} setProgress={setProgress}/>}
        {view==="tools"     && <ToolsScreen profile={profile}/>}
      </div>
      <BottomNav view={view} setView={setView}/>
    </div>
  );
}import { useState, useEffect, useRef, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

const T = {
  bg:"#060610", surface:"#0C0C1E", s2:"#111128", s3:"#161632",
  border:"#1E1E3A", border2:"#282850",
  accent:"#FF4D00", accentD:"rgba(255,77,0,0.12)", accentB:"rgba(255,77,0,0.25)",
  teal:"#00D9A3", tealD:"rgba(0,217,163,0.1)",
  purple:"#7B5CF7", purpleD:"rgba(123,92,247,0.12)",
  yellow:"#FFB800", yellowD:"rgba(255,184,0,0.12)",
  blue:"#4FC3F7", blueD:"rgba(79,195,247,0.12)",
  text:"#FFFFFF", t2:"#B5B5D0", muted:"#6A6A8E",
};

/* ── DATA ── */
const WARMUP = [
  {name:"Jumping Jacks",dur:"90s",icon:"🏃",desc:"Full body activation"},
  {name:"Arm Circles",dur:"60s each",icon:"🔄",desc:"Shoulder mobility"},
  {name:"Hip Rotations",dur:"60s each",icon:"🌀",desc:"Hip joint prep"},
  {name:"Leg Swings",dur:"60s each",icon:"🦵",desc:"Hamstring & hip flexor"},
  {name:"Inchworms",dur:"8 reps",icon:"🐛",desc:"Full chain activation"},
];
const COOLDOWN = [
  {name:"Child's Pose",dur:"90s",icon:"🧘",muscle:"Spine, Lats"},
  {name:"Hamstring Stretch",dur:"60s each",icon:"🦵",muscle:"Hamstrings"},
  {name:"Pigeon Pose",dur:"90s each",icon:"🧘",muscle:"Hip Flexors, Glutes"},
  {name:"Chest Opener",dur:"60s",icon:"💪",muscle:"Chest, Shoulders"},
];
const CORE = [
  {name:"Plank",dur:"60s",sets:3,icon:"💪",muscle:"Full Core"},
  {name:"Russian Twists",sets:3,reps:"20",icon:"🔄",muscle:"Obliques"},
  {name:"Hanging Leg Raises",sets:3,reps:"12",icon:"🦵",muscle:"Lower Abs"},
  {name:"Dead Bug",sets:3,reps:"10 each",icon:"🐛",muscle:"Core Stability"},
];
const PUSH = {
  beginner:[
    {name:"Push-Ups",sets:3,reps:"10–12",icon:"💪",muscle:"Chest, Shoulders, Triceps",tip:"Keep core tight"},
    {name:"Incline Push-Ups",sets:3,reps:"12–15",icon:"💪",muscle:"Upper Chest",tip:"Hands on bench"},
    {name:"DB Shoulder Press",sets:3,reps:"12",icon:"🏋️",muscle:"Deltoids",tip:"Full ROM overhead"},
    {name:"Tricep Dips",sets:3,reps:"10–12",icon:"💪",muscle:"Triceps",tip:"Elbows back"},
  ],
  intermediate:[
    {name:"Barbell Bench Press",sets:4,reps:"8–10",icon:"🏋️",muscle:"Chest",tip:"Retract scapula"},
    {name:"Incline DB Press",sets:3,reps:"10–12",icon:"💪",muscle:"Upper Chest",tip:"30–45° angle"},
    {name:"Overhead Press",sets:4,reps:"8–10",icon:"🏋️",muscle:"Shoulders",tip:"Brace core"},
    {name:"Lateral Raises",sets:3,reps:"15",icon:"💪",muscle:"Side Delts",tip:"Slight bend in elbow"},
    {name:"Tricep Pushdown",sets:3,reps:"12–15",icon:"🏋️",muscle:"Triceps",tip:"Elbows pinned"},
  ],
  advanced:[
    {name:"Barbell Bench Press",sets:5,reps:"5",icon:"🏋️",muscle:"Chest",tip:"Arch + leg drive"},
    {name:"Incline Barbell Press",sets:4,reps:"6–8",icon:"🏋️",muscle:"Upper Chest",tip:"Touch upper chest"},
    {name:"Weighted Dips",sets:4,reps:"8–10",icon:"💪",muscle:"Chest, Triceps",tip:"Lean forward"},
    {name:"DB Flyes",sets:3,reps:"12–15",icon:"💪",muscle:"Chest Stretch",tip:"Slight elbow bend"},
    {name:"Arnold Press",sets:4,reps:"10–12",icon:"🏋️",muscle:"Full Deltoid",tip:"Supinate during press"},
  ],
};
const PULL = {
  beginner:[
    {name:"Lat Pulldown",sets:3,reps:"12",icon:"🏋️",muscle:"Lats",tip:"Pull to upper chest"},
    {name:"Dumbbell Row",sets:3,reps:"12 each",icon:"💪",muscle:"Mid Back",tip:"Elbow to hip"},
    {name:"Face Pulls",sets:3,reps:"15",icon:"🏋️",muscle:"Rear Delts",tip:"External rotate at top"},
    {name:"Bicep Curls",sets:3,reps:"12",icon:"💪",muscle:"Biceps",tip:"No swinging"},
  ],
  intermediate:[
    {name:"Pull-Ups",sets:4,reps:"8–10",icon:"💪",muscle:"Lats, Biceps",tip:"Dead hang to chin over"},
    {name:"Barbell Row",sets:4,reps:"8–10",icon:"🏋️",muscle:"Back",tip:"Hip hinge, row to navel"},
    {name:"Cable Row",sets:3,reps:"12",icon:"🏋️",muscle:"Mid Back",tip:"Full stretch at front"},
    {name:"Hammer Curls",sets:3,reps:"12",icon:"💪",muscle:"Brachialis",tip:"Neutral grip"},
  ],
  advanced:[
    {name:"Weighted Pull-Ups",sets:5,reps:"6–8",icon:"💪",muscle:"Lats",tip:"Controlled eccentric"},
    {name:"Pendlay Row",sets:4,reps:"6–8",icon:"🏋️",muscle:"Entire Back",tip:"Dead stop each rep"},
    {name:"Single-Arm DB Row",sets:4,reps:"10–12",icon:"💪",muscle:"Lats, Rhomboids",tip:"Full ROM"},
    {name:"Incline DB Curl",sets:3,reps:"12",icon:"💪",muscle:"Long Head Biceps",tip:"Full stretch"},
  ],
};
const LEGS = {
  beginner:[
    {name:"Bodyweight Squats",sets:3,reps:"15–20",icon:"🦵",muscle:"Quads, Glutes",tip:"Chest up, knees out"},
    {name:"Reverse Lunges",sets:3,reps:"10 each",icon:"🦵",muscle:"Quads, Hamstrings",tip:"Controlled step back"},
    {name:"Glute Bridges",sets:3,reps:"15",icon:"🍑",muscle:"Glutes, Hamstrings",tip:"Squeeze at top"},
    {name:"Calf Raises",sets:3,reps:"20",icon:"🦵",muscle:"Calves",tip:"Full ROM"},
  ],
  intermediate:[
    {name:"Barbell Back Squat",sets:4,reps:"8–10",icon:"🏋️",muscle:"Quads, Glutes",tip:"Break parallel"},
    {name:"Romanian Deadlift",sets:4,reps:"10",icon:"🏋️",muscle:"Hamstrings, Glutes",tip:"Hip hinge, bar close"},
    {name:"Leg Press",sets:3,reps:"12–15",icon:"🏋️",muscle:"Quads",tip:"Full depth"},
    {name:"Walking Lunges",sets:3,reps:"12 each",icon:"🦵",muscle:"Full Leg",tip:"Long stride"},
  ],
  advanced:[
    {name:"Back Squat",sets:5,reps:"5",icon:"🏋️",muscle:"Full Lower Body",tip:"Belt + wraps OK"},
    {name:"Deadlift",sets:4,reps:"5",icon:"🏋️",muscle:"Posterior Chain",tip:"Lat tension before pull"},
    {name:"Bulgarian Split Squat",sets:4,reps:"8–10",icon:"🦵",muscle:"Quads, Glutes",tip:"Knee tracks toe"},
    {name:"Leg Curl",sets:4,reps:"12",icon:"🏋️",muscle:"Hamstrings",tip:"Hip slightly elevated"},
  ],
};
const FULLBODY = {
  beginner:[
    {name:"Goblet Squat",sets:3,reps:"12",icon:"🦵",muscle:"Full Lower Body",tip:"Elbows in knees"},
    {name:"DB Row",sets:3,reps:"10 each",icon:"💪",muscle:"Back, Biceps",tip:"Controlled"},
    {name:"Push-Ups",sets:3,reps:"10",icon:"💪",muscle:"Chest, Triceps",tip:"Full ROM"},
    {name:"Glute Bridge",sets:3,reps:"15",icon:"🍑",muscle:"Glutes",tip:"Squeeze top"},
  ],
  intermediate:[
    {name:"Barbell Squat",sets:4,reps:"8",icon:"🏋️",muscle:"Lower Body",tip:"Depth + drive"},
    {name:"Pull-Ups",sets:3,reps:"8",icon:"💪",muscle:"Back",tip:"Dead hang"},
    {name:"Bench Press",sets:4,reps:"8",icon:"🏋️",muscle:"Chest",tip:"Retract scaps"},
    {name:"Romanian DL",sets:3,reps:"10",icon:"🏋️",muscle:"Hamstrings",tip:"Hip hinge"},
    {name:"Overhead Press",sets:3,reps:"10",icon:"🏋️",muscle:"Shoulders",tip:"Brace"},
  ],
  advanced:[
    {name:"Back Squat",sets:4,reps:"5",icon:"🏋️",muscle:"Lower Body",tip:"Heavy + full depth"},
    {name:"Weighted Pull-Ups",sets:4,reps:"6",icon:"💪",muscle:"Back",tip:"Controlled"},
    {name:"Bench Press",sets:4,reps:"5",icon:"🏋️",muscle:"Chest",tip:"Arch + drive"},
    {name:"Deadlift",sets:3,reps:"5",icon:"🏋️",muscle:"Full Body",tip:"Max effort"},
  ],
};
const CARDIO = {
  hiit:[
    {name:"Sprint Intervals",dur:"20 min",desc:"30s all-out / 30s walk × 20 rounds",cal:"~280 kcal"},
    {name:"Burpee EMOM",dur:"15 min",desc:"10 burpees every minute on the minute",cal:"~220 kcal"},
    {name:"Jump Rope HIIT",dur:"20 min",desc:"40s fast / 20s rest × 15 rounds",cal:"~240 kcal"},
  ],
  endurance:[
    {name:"Treadmill Run",dur:"35 min",desc:"Zone 2 — comfortable conversation pace",cal:"~300 kcal"},
    {name:"Cycling Steady-State",dur:"40 min",desc:"65–75% max HR on bike",cal:"~320 kcal"},
    {name:"Rowing Machine",dur:"30 min",desc:"2k intervals with 1 min rest",cal:"~280 kcal"},
  ],
  strength:[
    {name:"Sled Push/Pull",dur:"20 min",desc:"Heavy load, 20m runs × 10",cal:"~180 kcal"},
    {name:"Battle Ropes",dur:"15 min",desc:"30s on / 30s rest × 15",cal:"~160 kcal"},
  ],
};
const MEALS = {
  fatLoss:{
    veg:{
      breakfast:[
        {name:"Moong Dal Chilla",cal:280,p:18,c:32,f:8,desc:"3 chillas with mint chutney + curd"},
        {name:"Greek Yogurt Bowl",cal:220,p:20,c:24,f:4,desc:"250g yogurt, berries, chia seeds"},
        {name:"Oats + Whey",cal:300,p:28,c:38,f:6,desc:"Rolled oats, 1 scoop whey, banana"},
      ],
      lunch:[
        {name:"Palak Paneer (Light)",cal:320,p:24,c:18,f:14,desc:"200g paneer, spinach curry, 1 roti"},
        {name:"Quinoa Veggie Bowl",cal:380,p:16,c:55,f:8,desc:"Quinoa, roasted veg, tahini"},
        {name:"Dal + Brown Rice",cal:350,p:18,c:58,f:4,desc:"Protein dal, half cup brown rice"},
      ],
      dinner:[
        {name:"Grilled Paneer Salad",cal:280,p:20,c:10,f:16,desc:"100g grilled paneer, mixed greens"},
        {name:"Vegetable Soup + Roti",cal:300,p:12,c:44,f:6,desc:"Clear vegetable soup, 1 roti"},
        {name:"Egg White Bhurji",cal:200,p:26,c:8,f:6,desc:"5 egg whites scrambled with veggies"},
      ],
    },
    nonveg:{
      breakfast:[
        {name:"Egg White Omelette",cal:240,p:28,c:6,f:8,desc:"5 egg whites, spinach, mushrooms"},
        {name:"Chicken Poha",cal:320,p:30,c:28,f:8,desc:"Flattened rice with 150g chicken"},
        {name:"Scrambled Eggs + Toast",cal:280,p:24,c:22,f:10,desc:"3 whole eggs, multigrain toast"},
      ],
      lunch:[
        {name:"Grilled Chicken Breast",cal:350,p:46,c:18,f:8,desc:"220g chicken, salad, quinoa"},
        {name:"Tuna Salad Bowl",cal:280,p:38,c:8,f:10,desc:"Canned tuna, greens, olive oil"},
        {name:"Chicken Tikka + Salad",cal:380,p:42,c:14,f:12,desc:"Tandoori chicken, raita, veggies"},
      ],
      dinner:[
        {name:"Baked Salmon",cal:320,p:40,c:4,f:16,desc:"180g salmon, steamed broccoli"},
        {name:"Lean Beef Stir Fry",cal:340,p:38,c:14,f:12,desc:"Beef strips, bell peppers, mushrooms"},
        {name:"Egg Drop Soup + Chicken",cal:260,p:34,c:8,f:8,desc:"Protein-rich low-cal dinner"},
      ],
    },
  },
  muscleGain:{
    veg:{
      breakfast:[
        {name:"Masala Oats + Paneer",cal:520,p:32,c:62,f:14,desc:"Oats with 120g paneer, veggies"},
        {name:"Protein Smoothie Bowl",cal:480,p:40,c:52,f:10,desc:"Whey, banana, oats, peanut butter"},
        {name:"Paneer Bhurji + Toast",cal:500,p:30,c:45,f:18,desc:"Scrambled paneer, multigrain"},
      ],
      lunch:[
        {name:"Rajma Rice + Salad",cal:620,p:28,c:92,f:8,desc:"Kidney bean curry, rice, raita"},
        {name:"Chole + Rice",cal:600,p:26,c:90,f:10,desc:"Chickpea curry, 1 cup rice, raita"},
        {name:"Dal Makhani + Roti",cal:560,p:24,c:72,f:14,desc:"Rich lentil curry, 3 rotis"},
      ],
      dinner:[
        {name:"Tofu Bhurji + Roti",cal:480,p:30,c:50,f:14,desc:"Scrambled tofu, spiced, with rotis"},
        {name:"Paneer Tikka Wrap",cal:500,p:28,c:52,f:16,desc:"Grilled paneer, whole wheat wrap"},
        {name:"Mixed Dal + Rice",cal:520,p:24,c:74,f:10,desc:"Protein-rich mixed lentils"},
      ],
    },
    nonveg:{
      breakfast:[
        {name:"Egg Bhurji + Toast",cal:520,p:38,c:42,f:18,desc:"4 whole eggs scrambled, 2 toast"},
        {name:"Chicken Paratha",cal:580,p:44,c:65,f:14,desc:"Chicken stuffed whole wheat paratha"},
        {name:"Omelette + Rice",cal:550,p:40,c:55,f:16,desc:"4 egg omelette, steamed rice"},
      ],
      lunch:[
        {name:"Chicken Rice Bowl",cal:650,p:54,c:72,f:12,desc:"250g grilled chicken, rice, veggies"},
        {name:"Grilled Fish + Quinoa",cal:580,p:52,c:55,f:12,desc:"200g fish, quinoa, salad"},
        {name:"Egg Fried Rice",cal:560,p:28,c:70,f:16,desc:"3 whole eggs, rice, soy sauce"},
      ],
      dinner:[
        {name:"Beef + Sweet Potato",cal:620,p:52,c:58,f:14,desc:"Lean beef, sweet potato, greens"},
        {name:"Salmon + Brown Rice",cal:600,p:48,c:60,f:16,desc:"Baked salmon, brown rice, broccoli"},
        {name:"Chicken Pasta",cal:640,p:50,c:72,f:14,desc:"Grilled chicken, whole wheat pasta"},
      ],
    },
  },
};

/* ── UTILS ── */
const calcBMR = (w,h,a,g) => g==="male" ? 10*w+6.25*h-5*a+5 : 10*w+6.25*h-5*a-161;
const calcTDEE = (bmr,lv) => Math.round(bmr*({beginner:1.375,intermediate:1.55,advanced:1.725}[lv]||1.55));
const calcTarget = (tdee,goal) => ({fatLoss:tdee-400,muscleGain:tdee+300,strength:tdee+150,endurance:tdee-100,maintenance:tdee}[goal]||tdee);
const calcBMI = (w,h) => (w/((h/100)**2)).toFixed(1);
const getBMICat = (bmi) => {
  if(bmi<18.5) return {label:"Underweight",color:T.yellow};
  if(bmi<25)   return {label:"Normal Weight",color:T.teal};
  if(bmi<30)   return {label:"Overweight",color:"#FF9500"};
  return {label:"Obese",color:T.accent};
};
const pickRand = (arr) => arr[Math.floor(Math.random()*arr.length)];

const getDayPlan = (profile, dayIdx) => {
  const splits = ["Full Body","Push","Rest","Pull","Legs","Push & Pull","Rest"];
  const split = splits[dayIdx%7];
  const lv = profile.level||"intermediate";
  const isRest = split==="Rest";
  const cardioMap = {fatLoss:"hiit",muscleGain:"endurance",strength:"strength",endurance:"hiit",maintenance:"endurance"};
  const cardioType = cardioMap[profile.goal]||"endurance";
  let strength = [];
  if(split==="Push") strength = PUSH[lv]||PUSH.intermediate;
  else if(split==="Pull") strength = PULL[lv]||PULL.intermediate;
  else if(split==="Legs") strength = LEGS[lv]||LEGS.intermediate;
  else if(split==="Push & Pull") strength = [...(PUSH[lv]||[]).slice(0,3),...(PULL[lv]||[]).slice(0,3)];
  else strength = FULLBODY[lv]||FULLBODY.intermediate;
  const cardioArr = CARDIO[cardioType]||CARDIO.endurance;
  const duration = isRest ? 0 : {beginner:45,intermediate:60,advanced:75}[lv]||60;
  return {
    type:split, isRest, duration,
    warmup: WARMUP,
    strength,
    cardio: isRest ? [] : [cardioArr[dayIdx%cardioArr.length]],
    core: isRest ? [] : CORE,
    cooldown: COOLDOWN,
  };
};

const getMeals = (profile) => {
  const gk = profile.goal==="muscleGain" ? "muscleGain" : "fatLoss";
  const dk = profile.diet==="veg" ? "veg" : "nonveg";
  const m = (MEALS[gk]||MEALS.fatLoss)[dk]||MEALS.fatLoss.nonveg;
  return {
    breakfast: pickRand(m.breakfast),
    lunch: pickRand(m.lunch),
    dinner: pickRand(m.dinner),
    preworkout: {name:"Pre-Workout Fuel",cal:160,p:8,c:22,f:3,desc:"Banana + dates + black coffee"},
    postworkout: {name:"Post-Workout Recovery",cal:220,p:30,c:18,f:3,desc:"Whey protein shake + banana"},
  };
};

/* ── SHARED UI ── */
const Pill = ({label,color=T.accent,bg,style={}}) => (
  <span style={{display:"inline-flex",alignItems:"center",padding:"4px 11px",borderRadius:20,
    background:bg||color+"20",color,fontSize:12,fontWeight:600,...style}}>{label}</span>
);

const Card = ({children,style={},onClick}) => (
  <div onClick={onClick} style={{padding:18,borderRadius:20,background:T.surface,
    border:"1px solid "+T.border,cursor:onClick?"pointer":"default",...style}}>{children}</div>
);

const Label = ({children,color=T.accent}) => (
  <div style={{color,fontSize:11,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>{children}</div>
);

const BigTitle = ({children,style={}}) => (
  <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,color:T.text,letterSpacing:1.5,lineHeight:1,...style}}>{children}</div>
);

const ProgBar = ({value,max,color=T.accent,height=5}) => (
  <div style={{height,borderRadius:height/2,background:T.border,overflow:"hidden"}}>
    <div style={{height:"100%",width:Math.min((value/max)*100,100)+"%",background:color,borderRadius:height/2,transition:"width 0.6s ease"}}/>
  </div>
);

const SliderField = ({label,unit,value,min,max,onChange}) => (
  <div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
      <span style={{color:T.t2,fontSize:13}}>{label}</span>
      <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:T.accent}}>{value}<span style={{fontSize:13,marginLeft:2,color:T.muted}}>{unit}</span></span>
    </div>
    <input type="range" min={min} max={max} value={value} onChange={e=>onChange(Number(e.target.value))}
      style={{width:"100%",accentColor:T.accent,cursor:"pointer"}}/>
    <div style={{display:"flex",justifyContent:"space-between",color:T.muted,fontSize:11,marginTop:4}}>
      <span>{min}{unit}</span><span>{max}{unit}</span>
    </div>
  </div>
);

/* ── ONBOARDING ── */
const Onboarding = ({onComplete}) => {
  const [step,setStep] = useState(0);
  const [d,setD] = useState({name:"",age:25,gender:"male",weight:75,height:175,level:"intermediate",goal:"muscleGain",location:"gym",diet:"nonveg"});

  const bmi = calcBMI(d.weight,d.height);
  const bmiCat = getBMICat(bmi);
  const bmr = calcBMR(d.weight,d.height,d.age,d.gender);
  const tdee = calcTDEE(bmr,d.level);
  const target = calcTarget(tdee,d.goal);

  const steps = [
    {title:"WHO ARE YOU?",sub:"Let's build your personalized fitness blueprint",content:(
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div>
          <div style={{color:T.t2,fontSize:13,marginBottom:8}}>Your Name</div>
          <input value={d.name} onChange={e=>setD({...d,name:e.target.value})} placeholder="Enter your name..."
            style={{width:"100%",padding:"15px 18px",borderRadius:14,border:"1.5px solid "+T.border2,
              background:T.s2,color:T.text,fontSize:16}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <div>
            <div style={{color:T.t2,fontSize:13,marginBottom:8}}>Age</div>
            <input type="number" value={d.age} onChange={e=>setD({...d,age:Number(e.target.value)})} min={16} max={80}
              style={{width:"100%",padding:"14px 16px",borderRadius:14,border:"1.5px solid "+T.border2,background:T.s2,color:T.text,fontSize:16}}/>
          </div>
          <div>
            <div style={{color:T.t2,fontSize:13,marginBottom:8}}>Gender</div>
            <div style={{display:"flex",gap:8,height:50}}>
              {["male","female"].map(g=>(
                <button key={g} onClick={()=>setD({...d,gender:g})} style={{
                  flex:1,borderRadius:14,border:"1.5px solid "+(d.gender===g?T.accent:T.border2),
                  background:d.gender===g?T.accentD:T.s2,color:d.gender===g?T.accent:T.muted,
                  fontWeight:600,fontSize:13,cursor:"pointer",textTransform:"capitalize"}}>
                  {g==="male"?"♂ Male":"♀ Female"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )},
    {title:"YOUR BODY",sub:"We'll calculate your exact calorie & macro targets",content:(
      <div style={{display:"flex",flexDirection:"column",gap:22}}>
        <SliderField label="Weight" unit="kg" value={d.weight} min={40} max={150} onChange={v=>setD({...d,weight:v})}/>
        <SliderField label="Height" unit="cm" value={d.height} min={140} max={220} onChange={v=>setD({...d,height:v})}/>
        <div style={{padding:18,borderRadius:16,background:T.accentD,border:"1px solid "+T.accentB,textAlign:"center"}}>
          <div style={{color:T.muted,fontSize:12,marginBottom:4}}>YOUR BMI</div>
          <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:56,color:T.text,lineHeight:1}}>{bmi}</div>
          <div style={{color:bmiCat.color,fontWeight:700,fontSize:16,marginTop:4}}>{bmiCat.label}</div>
        </div>
      </div>
    )},
    {title:"FITNESS LEVEL",sub:"Be honest — your plan depends on this",content:(
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {[
          {k:"beginner",label:"Beginner",desc:"Less than 6 months training",emoji:"🌱"},
          {k:"intermediate",label:"Intermediate",desc:"6 months to 2 years",emoji:"⚡"},
          {k:"advanced",label:"Advanced",desc:"2+ years consistent training",emoji:"🔥"},
        ].map(l=>(
          <button key={l.k} onClick={()=>setD({...d,level:l.k})} style={{
            padding:18,borderRadius:16,border:"1.5px solid "+(d.level===l.k?T.accent:T.border),
            background:d.level===l.k?T.accentD:T.surface,cursor:"pointer",
            display:"flex",alignItems:"center",gap:14,textAlign:"left",width:"100%"}}>
            <span style={{fontSize:30}}>{l.emoji}</span>
            <div style={{flex:1}}>
              <div style={{color:T.text,fontWeight:700,fontSize:16}}>{l.label}</div>
              <div style={{color:T.muted,fontSize:13}}>{l.desc}</div>
            </div>
            {d.level===l.k&&<div style={{width:22,height:22,borderRadius:"50%",background:T.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",flexShrink:0}}>✓</div>}
          </button>
        ))}
      </div>
    )},
    {title:"YOUR GOAL",sub:"What's driving you to train?",content:(
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {[
          {k:"fatLoss",label:"Fat Loss",desc:"Burn fat & get lean",emoji:"🔥",color:T.accent},
          {k:"muscleGain",label:"Muscle Gain",desc:"Build size & mass",emoji:"💪",color:T.purple},
          {k:"strength",label:"Strength",desc:"Get stronger, lift more",emoji:"🏋️",color:T.yellow},
          {k:"endurance",label:"Endurance",desc:"Cardio & stamina",emoji:"🏃",color:T.teal},
          {k:"maintenance",label:"Maintenance",desc:"Stay fit & healthy",emoji:"⚖️",color:T.blue},
        ].map(g=>(
          <button key={g.k} onClick={()=>setD({...d,goal:g.k})} style={{
            padding:14,borderRadius:16,border:"1.5px solid "+(d.goal===g.k?g.color:T.border),
            background:d.goal===g.k?g.color+"18":T.surface,cursor:"pointer",
            display:"flex",alignItems:"center",gap:12,textAlign:"left",width:"100%"}}>
            <span style={{fontSize:24}}>{g.emoji}</span>
            <div style={{flex:1}}>
              <div style={{color:T.text,fontWeight:700}}>{g.label}</div>
              <div style={{color:T.muted,fontSize:12}}>{g.desc}</div>
            </div>
            {d.goal===g.k&&<div style={{width:18,height:18,borderRadius:"50%",background:g.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff",flexShrink:0}}>✓</div>}
          </button>
        ))}
      </div>
    )},
    {title:"FINAL SETUP",sub:"Almost there — two quick preferences",content:(
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div>
          <div style={{color:T.t2,fontSize:13,marginBottom:10}}>Training Location</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[{k:"gym",e:"🏋️",t:"Gym",dd:"Full equipment"},{k:"home",e:"🏠",t:"Home",dd:"Bodyweight only"}].map(l=>(
              <button key={l.k} onClick={()=>setD({...d,location:l.k})} style={{
                padding:18,borderRadius:16,border:"1.5px solid "+(d.location===l.k?T.accent:T.border),
                background:d.location===l.k?T.accentD:T.surface,cursor:"pointer",textAlign:"center",width:"100%"}}>
                <div style={{fontSize:28}}>{l.e}</div>
                <div style={{color:T.text,fontWeight:700,marginTop:6}}>{l.t}</div>
                <div style={{color:T.muted,fontSize:12}}>{l.dd}</div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div style={{color:T.t2,fontSize:13,marginBottom:10}}>Diet Preference</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[{k:"veg",e:"🌱",t:"Vegetarian",dd:"Plant-based"},{k:"nonveg",e:"🍗",t:"Non-Veg",dd:"Includes meat & eggs"}].map(dd=>(
              <button key={dd.k} onClick={()=>setD({...d,diet:dd.k})} style={{
                padding:18,borderRadius:16,border:"1.5px solid "+(d.diet===dd.k?T.teal:T.border),
                background:d.diet===dd.k?T.tealD:T.surface,cursor:"pointer",textAlign:"center",width:"100%"}}>
                <div style={{fontSize:28}}>{dd.e}</div>
                <div style={{color:T.text,fontWeight:700,marginTop:6}}>{dd.t}</div>
                <div style={{color:T.muted,fontSize:12}}>{dd.dd}</div>
              </button>
            ))}
          </div>
        </div>
        <div style={{padding:16,borderRadius:16,background:T.accentD,border:"1px solid "+T.accentB}}>
          <div style={{color:T.accent,fontWeight:700,marginBottom:12}}>📊 Your Daily Targets</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {[
              {l:"Calories",v:target+" kcal"},
              {l:"Protein",v:Math.round(d.weight*2.2)+"g"},
              {l:"BMI",v:bmi},
            ].map(s=>(
              <div key={s.l} style={{padding:"10px 12px",borderRadius:12,background:T.surface,textAlign:"center"}}>
                <div style={{color:T.muted,fontSize:11}}>{s.l}</div>
                <div style={{color:T.text,fontWeight:700,fontSize:14,marginTop:2}}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )},
  ];

  const canContinue = step===0 ? d.name.trim().length>0 : true;

  return (
    <div style={{height:"100%",background:T.bg,display:"flex",flexDirection:"column",padding:"0 22px",fontFamily:"Outfit,sans-serif",overflowY:"auto"}}>
      <div style={{paddingTop:48}}>
        <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:50,color:T.accent,letterSpacing:3,lineHeight:1}}>FIT<span style={{color:T.text}}>AI</span></div>
        <div style={{color:T.muted,fontSize:13,marginTop:2}}>Your Elite AI Personal Trainer</div>
      </div>
      <div style={{display:"flex",gap:6,margin:"22px 0"}}>
        {steps.map((_,i)=>(
          <div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=step?T.accent:T.border,transition:"background 0.3s"}}/>
        ))}
      </div>
      <div style={{flex:1,overflowY:"auto",paddingRight:4}}>
        <Label>{`STEP ${step+1} OF ${steps.length}`}</Label>
        <BigTitle style={{marginBottom:6,fontSize:32}}>{steps[step].title}</BigTitle>
        <div style={{color:T.muted,fontSize:14,marginBottom:24}}>{steps[step].sub}</div>
        {steps[step].content}
      </div>
      <div style={{paddingBottom:36,paddingTop:16}}>
        <button onClick={()=>{ if(step<steps.length-1) setStep(step+1); else onComplete(d); }}
          disabled={!canContinue}
          style={{width:"100%",padding:"17px",borderRadius:16,border:"none",
            background:canContinue?T.accent:T.s3,color:T.text,
            fontWeight:800,fontSize:17,cursor:canContinue?"pointer":"not-allowed",transition:"all 0.2s"}}>
          {step<steps.length-1 ? "Continue →" : "🚀 Launch My Fitness Plan"}
        </button>
        {step>0&&(
          <button onClick={()=>setStep(step-1)} style={{width:"100%",padding:"13px",marginTop:8,
            border:"none",background:"transparent",color:T.muted,fontWeight:600,fontSize:14,cursor:"pointer"}}>← Back</button>
        )}
      </div>
    </div>
  );
};

/* ── DASHBOARD ── */
const Dashboard = ({profile,workout,meals,water,setWater,setView}) => {
  const bmr = calcBMR(profile.weight,profile.height,profile.age,profile.gender);
  const tdee = calcTDEE(bmr,profile.level);
  const target = calcTarget(tdee,profile.goal);
  const totalCal = meals ? [meals.breakfast,meals.lunch,meals.dinner].reduce((s,m)=>s+(m?.cal||0),0) : 0;
  const hour = new Date().getHours();
  const greeting = hour<12?"Morning":hour<17?"Afternoon":"Evening";
  const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const today = new Date().getDay();
  const goalLabel = {fatLoss:"Fat Loss",muscleGain:"Muscle Gain",strength:"Strength",endurance:"Endurance",maintenance:"Maintenance"}[profile.goal]||profile.goal;

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div>
            <div style={{color:T.muted,fontSize:14,marginBottom:3}}>Good {greeting} 👋</div>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:34,color:T.text,letterSpacing:1,lineHeight:1}}>{profile.name||"Athlete"}</div>
            <Pill label={goalLabel} style={{marginTop:8}}/>
          </div>
          <div style={{width:50,height:50,borderRadius:"50%",background:"linear-gradient(135deg,"+T.accent+",#ff7700)",
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,border:"2px solid "+T.accentB}}>
            {profile.gender==="female"?"👩":"👨"}
          </div>
        </div>
        <div style={{display:"flex",gap:6,paddingBottom:22}}>
          {dayNames.map((d,i)=>(
            <div key={d} style={{flex:1,textAlign:"center"}}>
              <div style={{fontSize:10,color:T.muted,marginBottom:5}}>{d[0]}</div>
              <div style={{aspectRatio:"1",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",
                background:i===today?T.accent:i<today?T.tealD:T.s2,
                border:"1px solid "+(i===today?T.accent:i<today?T.teal+"55":T.border)}}>
                <span style={{fontSize:9,color:i===today?T.text:i<today?T.teal:T.muted}}>{i<today?"✓":i===today?"▶":""}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{padding:"0 22px",display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:10,marginBottom:18}}>
        {[
          {icon:"🔥",value:"7",unit:" day",label:"Streak",color:T.accent},
          {icon:"⚖️",value:profile.weight,unit:"kg",label:"Weight",color:T.teal},
          {icon:"📊",value:calcBMI(profile.weight,profile.height),unit:"",label:"BMI",color:T.purple},
          {icon:"💧",value:water.toFixed(1),unit:"L",label:"Water",color:T.blue},
        ].map(s=>(
          <div key={s.label} style={{padding:"14px 8px",borderRadius:16,background:T.surface,border:"1px solid "+T.border,textAlign:"center"}}>
            <div style={{fontSize:18,marginBottom:4}}>{s.icon}</div>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:22,color:s.color,lineHeight:1}}>{s.value}<span style={{fontSize:11,color:T.muted}}>{s.unit}</span></div>
            <div style={{fontSize:10,color:T.muted,marginTop:3,fontWeight:500}}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{padding:"0 22px",marginBottom:18}}>
        <div onClick={()=>setView("workout")} style={{borderRadius:22,overflow:"hidden",cursor:"pointer",
          background:"linear-gradient(135deg,#1a0800,#2d1200,#1a0400)",border:"1.5px solid "+T.accentB}}>
          <div style={{padding:22}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
              <div>
                <Label>TODAY'S SESSION</Label>
                <BigTitle style={{fontSize:38}}>{workout.isRest?"REST DAY":(workout.type+" DAY").toUpperCase()}</BigTitle>
              </div>
              <div style={{width:56,height:56,borderRadius:"50%",background:T.accentD,border:"2px solid "+T.accent,
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>
                {workout.isRest?"😴":"🔥"}
              </div>
            </div>
            {!workout.isRest&&(
              <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
                {["⏱ "+workout.duration+" min","💪 "+workout.strength.length+" exercises","📍 "+(profile.location==="gym"?"Gym":"Home")].map(t=>(
                  <Pill key={t} label={t}/>
                ))}
              </div>
            )}
            <button style={{width:"100%",padding:"15px",borderRadius:14,background:T.accent,border:"none",
              color:T.text,fontWeight:800,fontSize:15,cursor:"pointer"}}>
              {workout.isRest?"View Recovery Plan →":"Start Session →"}
            </button>
          </div>
        </div>
      </div>

      <div style={{padding:"0 22px",marginBottom:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <BigTitle style={{fontSize:20}}>TODAY'S NUTRITION</BigTitle>
          <button onClick={()=>setView("diet")} style={{color:T.accent,fontSize:13,fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>View Plan →</button>
        </div>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:10}}>
            <div>
              <div style={{color:T.muted,fontSize:12,marginBottom:2}}>Calories Tracked</div>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:34,color:T.text}}>{totalCal}<span style={{fontSize:13,color:T.muted}}>/{target} kcal</span></div>
            </div>
            <div style={{color:totalCal<=target?T.teal:T.accent,fontWeight:700,fontSize:12}}>{Math.round((totalCal/target)*100)}% of goal</div>
          </div>
          <ProgBar value={totalCal} max={target} color={totalCal<=target?T.teal:T.accent} height={6}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:14}}>
            {[
              {l:"Protein",v:Math.round(profile.weight*2.2),c:T.accent},
              {l:"Carbs",v:Math.round(target*0.45/4),c:T.purple},
              {l:"Fats",v:Math.round(target*0.25/9),c:T.yellow},
            ].map(m=>(
              <div key={m.l} style={{padding:"10px 12px",borderRadius:12,background:T.s2,textAlign:"center"}}>
                <div style={{color:m.c,fontFamily:"'Bebas Neue',cursive",fontSize:20}}>{m.v}g</div>
                <div style={{color:T.muted,fontSize:11,marginTop:2}}>{m.l} target</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{padding:"0 22px",marginBottom:18}}>
        <Card style={{background:"linear-gradient(135deg,#040d18,#071428)",border:"1px solid "+T.blue+"44"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <BigTitle style={{fontSize:20,color:T.blue}}>💧 HYDRATION</BigTitle>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:T.blue}}>{water.toFixed(1)}L<span style={{fontSize:12,color:T.muted}}>/3L</span></div>
          </div>
          <ProgBar value={water} max={3} color={T.blue} height={6}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(8,1fr)",gap:6,marginTop:14}}>
            {Array.from({length:8},(_,i)=>i).map(i=>(
              <button key={i} onClick={()=>setWater(Math.min(4,water+0.25))} style={{
                aspectRatio:"1",borderRadius:8,border:"1px solid "+(water>=(i+1)*0.375?T.blue:T.border),
                background:water>=(i+1)*0.375?T.blueD:T.s2,cursor:"pointer",fontSize:12,
                display:"flex",alignItems:"center",justifyContent:"center",color:water>=(i+1)*0.375?T.blue:T.muted}}>💧</button>
            ))}
          </div>
          <div style={{color:T.muted,fontSize:11,textAlign:"center",marginTop:8}}>Tap to log 250ml</div>
        </Card>
      </div>

      <div style={{padding:"0 22px"}}>
        <BigTitle style={{fontSize:20,marginBottom:14}}>QUICK ACCESS</BigTitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[
            {v:"coach",icon:"🤖",label:"AI Coach",desc:"Real-time training advice",color:T.purple},
            {v:"progress",icon:"📈",label:"Progress",desc:"Track your results",color:T.teal},
            {v:"diet",icon:"🥗",label:"Diet Plan",desc:"Full nutrition guide",color:T.accent},
            {v:"tools",icon:"🛠️",label:"Tools",desc:"BMI, supplements & more",color:T.yellow},
          ].map(a=>(
            <button key={a.v} onClick={()=>setView(a.v)} style={{
              padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border,
              textAlign:"left",cursor:"pointer",display:"flex",flexDirection:"column",gap:8,width:"100%"}}>
              <div style={{fontSize:26}}>{a.icon}</div>
              <div style={{color:a.color,fontWeight:700,fontSize:15}}>{a.label}</div>
              <div style={{color:T.muted,fontSize:12}}>{a.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── WORKOUT ── */
const WorkoutScreen = ({workout,profile}) => {
  const [section,setSection] = useState("warmup");
  const [done,setDone] = useState(new Set());
  const [timer,setTimer] = useState(0);
  const timerRef = useRef(null);

  useEffect(()=>{
    if(timer>0){
      timerRef.current = setInterval(()=>setTimer(t=>{ if(t<=1){ clearInterval(timerRef.current); return 0; } return t-1; }),1000);
    }
    return ()=>clearInterval(timerRef.current);
  },[timer]);

  const sectionDefs = [
    {k:"warmup",l:"Warm-Up",icon:"🔥"},
    {k:"strength",l:"Strength",icon:"💪"},
    {k:"cardio",l:"Cardio",icon:"🏃"},
    {k:"core",l:"Core",icon:"⚡"},
    {k:"cooldown",l:"Cool-Down",icon:"🧘"},
  ].filter(s=>(workout[s.k]||[]).length>0);

  const current = workout[section]||[];
  const total = sectionDefs.reduce((a,s)=>a+(workout[s.k]||[]).length,0);

  if(workout.isRest) return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 24px"}}>
        <Label color={T.teal}>REST & RECOVERY</Label>
        <BigTitle style={{fontSize:40}}>REST DAY 😴</BigTitle>
        <div style={{color:T.muted,fontSize:14,marginTop:8}}>Recovery is where the magic happens. Trust the process.</div>
      </div>
      <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
        {[
          {t:"🚶 Active Recovery",items:["Light 20-min walk or yoga","Swimming at easy pace","Mobility drills & stretching","Foam rolling 15 min"]},
          {t:"🥗 Nutrition on Rest Days",items:["Still hit your protein targets","Reduce carbs slightly","Prioritize anti-inflammatory foods","Berries, turmeric, leafy greens"]},
          {t:"😴 Sleep & Recovery",items:["Target 8-9 hours sleep","Sleep before midnight","Cold shower or ice bath","Magnesium supplement before bed"]},
        ].map(s=>(
          <Card key={s.t}>
            <div style={{color:T.teal,fontWeight:700,fontSize:15,marginBottom:12}}>{s.t}</div>
            {s.items.map(item=>(
              <div key={item} style={{color:T.t2,fontSize:14,marginBottom:8,paddingLeft:12,borderLeft:"2px solid "+T.teal+"44"}}>{item}</div>
            ))}
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <div style={{padding:"48px 22px 14px",flexShrink:0}}>
        <Label>TODAY'S SESSION</Label>
        <BigTitle style={{fontSize:36}}>{workout.type.toUpperCase()} DAY</BigTitle>
        <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
          <Pill label={"⏱ "+workout.duration+" min"}/>
          <Pill label={"💪 "+total+" exercises"} color={T.purple}/>
          <Pill label={profile.level} color={T.teal}/>
        </div>
        <div style={{marginTop:14}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{color:T.muted,fontSize:12}}>{done.size} / {total} completed</span>
            <span style={{color:T.teal,fontSize:12,fontWeight:600}}>{Math.round((done.size/Math.max(1,total))*100)}%</span>
          </div>
          <ProgBar value={done.size} max={total} color={T.teal} height={4}/>
        </div>
      </div>

      <div style={{padding:"10px 22px",overflowX:"auto",flexShrink:0}}>
        <div style={{display:"flex",gap:8,width:"max-content"}}>
          {sectionDefs.map(s=>(
            <button key={s.k} onClick={()=>setSection(s.k)} style={{
              padding:"8px 14px",borderRadius:22,border:"1px solid "+(section===s.k?T.accent:T.border),
              background:section===s.k?T.accentD:T.s2,color:section===s.k?T.accent:T.muted,
              fontWeight:600,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap"}}>
              {s.icon} {s.l}
            </button>
          ))}
        </div>
      </div>

      {timer>0&&(
        <div style={{margin:"0 22px 12px",padding:"12px 18px",borderRadius:16,
          background:T.purpleD,border:"1px solid "+T.purple+"44",
          display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{color:T.muted,fontSize:11}}>REST TIMER</div>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,color:T.text}}>
              {Math.floor(timer/60)}:{String(timer%60).padStart(2,"0")}
            </div>
          </div>
          <button onClick={()=>{ clearInterval(timerRef.current); setTimer(0); }} style={{
            padding:"8px 14px",borderRadius:10,border:"1px solid "+T.border,
            background:T.s2,color:T.muted,fontSize:13,cursor:"pointer"}}>Skip</button>
        </div>
      )}

      <div style={{flex:1,overflowY:"auto",padding:"0 22px 20px",display:"flex",flexDirection:"column",gap:12}}>
        {current.map((ex,i)=>{
          const key = section+"-"+i;
          const isDone = done.has(key);
          return (
            <div key={key} style={{padding:18,borderRadius:18,border:"1.5px solid "+(isDone?T.teal:T.border),
              background:isDone?T.tealD:T.surface,transition:"all 0.3s"}}>
              <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                <span style={{fontSize:24,flexShrink:0}}>{ex.icon||"💪"}</span>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:15,color:isDone?T.teal:T.text,marginBottom:6}}>{ex.name}</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:6}}>
                    {ex.sets&&<Pill label={ex.sets+" sets"}/>}
                    {ex.reps&&<Pill label={ex.reps+" reps"} color={T.t2} bg={T.s2}/>}
                    {(ex.dur||ex.duration)&&<Pill label={"⏱ "+(ex.dur||ex.duration)} color={T.purple}/>}
                    {ex.cal&&<Pill label={ex.cal} color={T.yellow}/>}
                  </div>
                  {ex.muscle&&<div style={{color:T.muted,fontSize:12}}>🎯 {ex.muscle}</div>}
                  {ex.tip&&<div style={{color:T.yellow,fontSize:12,marginTop:4}}>💡 {ex.tip}</div>}
                  {ex.desc&&<div style={{color:T.muted,fontSize:12,marginTop:4}}>{ex.desc}</div>}
                </div>
                <button onClick={()=>{
                  const n = new Set(done);
                  if(isDone){ n.delete(key); setDone(n); }
                  else { n.add(key); setDone(n); clearInterval(timerRef.current); setTimer(90); }
                }} style={{
                  width:36,height:36,borderRadius:"50%",flexShrink:0,cursor:"pointer",
                  border:"2px solid "+(isDone?T.teal:T.border2),background:isDone?T.teal:T.s2,
                  color:isDone?"#000":T.muted,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {isDone?"✓":""}
                </button>
              </div>
            </div>
          );
        })}
        {done.size>=total&&total>0&&(
          <div style={{padding:22,borderRadius:18,background:T.tealD,border:"1px solid "+T.teal,textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:34,color:T.teal,marginBottom:6}}>🎉 SESSION COMPLETE!</div>
            <div style={{color:T.t2,fontSize:14}}>Outstanding work! Recover well.</div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ── DIET ── */
const DietScreen = ({meals,profile}) => {
  const bmr = calcBMR(profile.weight,profile.height,profile.age,profile.gender);
  const tdee = calcTDEE(bmr,profile.level);
  const target = calcTarget(tdee,profile.goal);
  const proteinTarget = Math.round(profile.weight*2.2);
  const carbsTarget = Math.round(target*0.45/4);
  const fatsTarget = Math.round(target*0.25/9);

  const mealRows = meals ? [
    {l:"Breakfast",time:"7:00 AM",icon:"🌅",data:meals.breakfast},
    {l:"Pre-Workout",time:"10:00 AM",icon:"⚡",data:meals.preworkout},
    {l:"Lunch",time:"1:00 PM",icon:"☀️",data:meals.lunch},
    {l:"Post-Workout",time:"4:30 PM",icon:"💪",data:meals.postworkout},
    {l:"Dinner",time:"7:30 PM",icon:"🌙",data:meals.dinner},
  ] : [];

  const totals = mealRows.reduce((a,m)=>({cal:a.cal+(m.data?.cal||0),p:a.p+(m.data?.p||0),c:a.c+(m.data?.c||0),f:a.f+(m.data?.f||0)}),{cal:0,p:0,c:0,f:0});

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 20px"}}>
        <Label color={T.teal}>NUTRITION PLAN</Label>
        <BigTitle>TODAY'S DIET</BigTitle>
        <div style={{color:T.muted,fontSize:14,marginTop:8}}>
          {profile.diet==="veg"?"🌱 Vegetarian":"🍗 Non-Vegetarian"} • {profile.goal==="muscleGain"?"Muscle Gain":"Fat Loss"} Protocol
        </div>
      </div>
      <div style={{padding:"0 22px",marginBottom:18}}>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:10}}>
            <div>
              <div style={{color:T.muted,fontSize:12}}>Daily Calories</div>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,color:T.text}}>{totals.cal}<span style={{fontSize:13,color:T.muted}}>/{target}</span></div>
            </div>
            <div style={{color:totals.cal<=target?T.teal:T.accent,fontWeight:700}}>{totals.cal<=target?"✓ On Track":"Over Budget"}</div>
          </div>
          <ProgBar value={totals.cal} max={target} color={totals.cal<=target?T.teal:T.accent} height={8}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:16}}>
            {[{l:"Protein",v:totals.p,t:proteinTarget,c:T.accent},{l:"Carbs",v:totals.c,t:carbsTarget,c:T.purple},{l:"Fats",v:totals.f,t:fatsTarget,c:T.yellow}].map(m=>(
              <div key={m.l} style={{padding:12,borderRadius:14,background:T.s2}}>
                <div style={{color:m.c,fontFamily:"'Bebas Neue',cursive",fontSize:20}}>{m.v}g</div>
                <div style={{color:T.muted,fontSize:11}}>{m.l}</div>
                <ProgBar value={m.v} max={m.t} color={m.c} height={3}/>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:12}}>
        {mealRows.map(meal=>meal.data&&(
          <div key={meal.l} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  <span style={{fontSize:18}}>{meal.icon}</span>
                  <span style={{fontWeight:700,color:T.text}}>{meal.l}</span>
                  <span style={{color:T.muted,fontSize:12}}>{meal.time}</span>
                </div>
                <div style={{color:T.t2,fontWeight:600,fontSize:15}}>{meal.data.name}</div>
                <div style={{color:T.muted,fontSize:13,marginTop:2}}>{meal.data.desc}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:T.accent}}>{meal.data.cal}</div>
                <div style={{color:T.muted,fontSize:11}}>kcal</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {[{l:"P: "+meal.data.p+"g",c:T.accent},{l:"C: "+meal.data.c+"g",c:T.purple},{l:"F: "+meal.data.f+"g",c:T.yellow}].map(m=>(
                <Pill key={m.l} label={m.l} color={m.c}/>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── AI COACH ── */
const CoachScreen = ({profile}) => {
  const [msgs,setMsgs] = useState([{role:"assistant",content:"Hey "+profile.name+"! 💪 I'm your AI Fitness Coach — trainer, nutritionist, and performance specialist in one.\n\nI know your profile: "+profile.level+" level, aiming for "+profile.goal?.replace(/([A-Z])/g," $1").toLowerCase()+", training at the "+profile.location+".\n\nAsk me anything — workouts, nutrition, form, supplements, plateau-breaking, or motivation. I'm here 24/7!"}]);
  const [input,setInput] = useState("");
  const [loading,setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(()=>{ bottomRef.current?.scrollIntoView({behavior:"smooth"}); },[msgs]);

  const suggestions = ["How do I break a plateau?","Best pre-workout meal?","Is creatine safe?","Should I do cardio on rest days?","How to improve my squat?","Fix my recovery"];

  const send = async (text) => {
    const msg = text||input;
    if(!msg.trim()||loading) return;
    setMsgs(p=>[...p,{role:"user",content:msg}]);
    setInput("");
    setLoading(true);
    try {
      const bmr = calcBMR(profile.weight,profile.height,profile.age,profile.gender);
      const tdee = calcTDEE(bmr,profile.level);
      const target = calcTarget(tdee,profile.goal);
      const system = `You are an elite AI fitness coach — certified personal trainer (CPT), nutritionist, and sports performance specialist. You are personally coaching:
Name: ${profile.name}, Age: ${profile.age}, Gender: ${profile.gender}
Stats: ${profile.weight}kg, ${profile.height}cm, BMI: ${calcBMI(profile.weight,profile.height)}
Training: ${profile.level} level, Goal: ${profile.goal}, Location: ${profile.location}
Diet: ${profile.diet==="veg"?"Vegetarian":"Non-Vegetarian"}, Daily target: ${target} kcal, Protein: ${Math.round(profile.weight*2.2)}g

Give motivating, direct, evidence-based advice. Be specific with numbers. Address the athlete by name. Keep responses practical and under 5 paragraphs.`;

      const history = msgs.slice(1).map(m=>({role:m.role,content:m.content}));
      history.push({role:"user",content:msg});
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system,messages:history})
      });
      const data = await res.json();
      const reply = data.content?.map(b=>b.type==="text"?b.text:"").join("")||"Connection error. Try again!";
      setMsgs(p=>[...p,{role:"assistant",content:reply}]);
    } catch {
      setMsgs(p=>[...p,{role:"assistant",content:"⚠️ Network error. Please try again!"}]);
    } finally { setLoading(false); }
  };

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <div style={{padding:"48px 22px 16px",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:54,height:54,borderRadius:"50%",background:"linear-gradient(135deg,"+T.purple+","+T.accent+")",
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>🤖</div>
          <div>
            <BigTitle style={{fontSize:26}}>AI COACH</BigTitle>
            <div style={{display:"flex",alignItems:"center",gap:6,marginTop:2}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:T.teal}}/>
              <span style={{color:T.teal,fontSize:12,fontWeight:500}}>Active — Always on</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"6px 22px",display:"flex",flexDirection:"column",gap:14}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",gap:10,alignItems:"flex-end"}}>
            {m.role==="assistant"&&(
              <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,"+T.purple+","+T.accent+")",
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>🤖</div>
            )}
            <div style={{
              maxWidth:"80%",padding:"13px 16px",
              borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",
              background:m.role==="user"?"linear-gradient(135deg,"+T.accent+",#ff6600)":T.surface,
              border:m.role==="assistant"?"1px solid "+T.border:"none",
              color:T.text,fontSize:14,lineHeight:1.65,whiteSpace:"pre-wrap"}}>
              {m.content}
            </div>
          </div>
        ))}
        {loading&&(
          <div style={{display:"flex",gap:10,alignItems:"flex-end"}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,"+T.purple+","+T.accent+")",
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🤖</div>
            <div style={{padding:"13px 18px",borderRadius:"18px 18px 18px 4px",background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",gap:5}}>
                {[0,1,2].map(i=>(
                  <div key={i} style={{width:8,height:8,borderRadius:"50%",background:T.accent,
                    animation:"pulse 1.2s ease-in-out "+(i*0.22)+"s infinite"}}/>
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {msgs.length<=2&&(
        <div style={{padding:"8px 16px",overflowX:"auto",flexShrink:0}}>
          <div style={{display:"flex",gap:8,width:"max-content"}}>
            {suggestions.map(s=>(
              <button key={s} onClick={()=>send(s)} style={{
                padding:"8px 14px",borderRadius:20,border:"1px solid "+T.border,background:T.s2,
                color:T.t2,fontSize:12,cursor:"pointer",whiteSpace:"nowrap"}}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div style={{padding:"12px 16px 88px",background:T.surface,borderTop:"1px solid "+T.border,flexShrink:0}}>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{flex:1,background:T.s2,borderRadius:24,border:"1px solid "+T.border2,padding:"12px 18px"}}>
            <input value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); send(); } }}
              placeholder="Ask your coach anything..."
              style={{width:"100%",background:"transparent",border:"none",color:T.text,fontSize:15}}/>
          </div>
          <button onClick={()=>send()} disabled={!input.trim()||loading} style={{
            width:48,height:48,borderRadius:"50%",border:"none",
            cursor:input.trim()&&!loading?"pointer":"not-allowed",
            background:input.trim()&&!loading?T.accent:T.s3,
            fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:T.text}}>→</button>
        </div>
      </div>
    </div>
  );
};

/* ── PROGRESS ── */
const ProgressScreen = ({profile,progress,setProgress}) => {
  const [tab,setTab] = useState("overview");
  const [newWeight,setNewWeight] = useState("");

  const defaultLog = Array.from({length:7},(_,i)=>{
    const d=new Date(); d.setDate(d.getDate()-6+i);
    return {date:d.toLocaleDateString("en",{month:"short",day:"numeric"}),weight:parseFloat(profile.weight)+(i-3)*0.4};
  });
  const weightData = progress.weightLog?.length ? progress.weightLog : defaultLog;

  const strengthData = [
    {exercise:"Bench",kg:80,target:100},
    {exercise:"Squat",kg:100,target:140},
    {exercise:"Deadlift",kg:120,target:160},
    {exercise:"OHP",kg:55,target:75},
  ];

  const radarData = [
    {sub:"Strength",val:72},{sub:"Cardio",val:65},{sub:"Flexibility",val:55},
    {sub:"Nutrition",val:80},{sub:"Recovery",val:70},{sub:"Consistency",val:85},
  ];

  const addWeight = () => {
    if(!newWeight) return;
    const entry = {date:new Date().toLocaleDateString("en",{month:"short",day:"numeric"}),weight:parseFloat(newWeight)};
    setProgress(p=>({...p,weightLog:[...(p.weightLog||[]),entry]}));
    setNewWeight("");
  };

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 20px"}}>
        <Label color={T.teal}>YOUR JOURNEY</Label>
        <BigTitle>PROGRESS</BigTitle>
      </div>
      <div style={{padding:"0 22px 16px",display:"flex",gap:8}}>
        {[{k:"overview",l:"Overview"},{k:"weight",l:"Weight"},{k:"strength",l:"Strength"},{k:"weekly",l:"Report"}].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} style={{
            flex:1,padding:"10px 4px",borderRadius:12,border:"1px solid "+(tab===t.k?T.teal:T.border),
            background:tab===t.k?T.tealD:T.surface,color:tab===t.k?T.teal:T.muted,
            fontWeight:600,fontSize:12,cursor:"pointer"}}>
            {t.l}
          </button>
        ))}
      </div>

      {tab==="overview"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[
              {l:"Current Weight",v:profile.weight+" kg",c:T.teal,i:"⚖️"},
              {l:"BMI",v:calcBMI(profile.weight,profile.height),c:T.purple,i:"📊"},
              {l:"7-Day Streak",v:"7 days",c:T.accent,i:"🔥"},
              {l:"Workouts Done",v:"5 / 7",c:T.yellow,i:"✅"},
            ].map(s=>(
              <div key={s.l} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
                <div style={{fontSize:22,marginBottom:8}}>{s.i}</div>
                <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:26,color:s.c}}>{s.v}</div>
                <div style={{color:T.muted,fontSize:12,marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:T.text,marginBottom:14}}>FITNESS RADAR</div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={T.border}/>
                <PolarAngleAxis dataKey="sub" tick={{fill:T.muted,fontSize:12}}/>
                <Radar dataKey="val" stroke={T.accent} fill={T.accent} fillOpacity={0.2} strokeWidth={2}/>
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {tab==="weight"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:T.text,marginBottom:14}}>WEIGHT TREND</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weightData}>
                <XAxis dataKey="date" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} domain={["auto","auto"]} width={40}/>
                <Tooltip contentStyle={{background:T.s2,border:"1px solid "+T.border,borderRadius:12,color:T.text}}/>
                <Line type="monotone" dataKey="weight" stroke={T.teal} strokeWidth={3} dot={{fill:T.teal,r:4,strokeWidth:0}} activeDot={{r:6}}/>
              </LineChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:T.text,marginBottom:12}}>LOG WEIGHT</div>
            <div style={{display:"flex",gap:10}}>
              <input type="number" value={newWeight} onChange={e=>setNewWeight(e.target.value)} placeholder="kg"
                style={{flex:1,padding:"13px 16px",borderRadius:12,border:"1px solid "+T.border2,background:T.s2,color:T.text,fontSize:16}}/>
              <button onClick={addWeight} style={{padding:"13px 22px",borderRadius:12,background:T.teal,border:"none",color:"#000",fontWeight:700,cursor:"pointer",fontSize:15}}>Log</button>
            </div>
          </Card>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:T.text,marginBottom:12}}>HISTORY</div>
            {weightData.slice(-5).reverse().map((e,i,arr)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:i<arr.length-1?"1px solid "+T.border:"none"}}>
                <span style={{color:T.muted}}>{e.date}</span>
                <span style={{color:T.text,fontWeight:700}}>{Number(e.weight).toFixed(1)} kg</span>
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab==="strength"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <Card>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:T.text,marginBottom:14}}>LIFTING STATS</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={strengthData} layout="vertical" barSize={12}>
                <XAxis type="number" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis dataKey="exercise" type="category" tick={{fill:T.t2,fontSize:13}} axisLine={false} tickLine={false} width={65}/>
                <Tooltip contentStyle={{background:T.s2,border:"1px solid "+T.border,borderRadius:12,color:T.text}}/>
                <Bar dataKey="kg" fill={T.accent} radius={[0,8,8,0]} name="Current (kg)"/>
              </BarChart>
            </ResponsiveContainer>
          </Card>
          {strengthData.map(s=>(
            <div key={s.exercise} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                <span style={{color:T.t2,fontWeight:600}}>{s.exercise}</span>
                <span><span style={{fontFamily:"'Bebas Neue',cursive",fontSize:24,color:T.accent}}>{s.kg}</span><span style={{color:T.muted,fontSize:13}}> / {s.target} kg</span></span>
              </div>
              <ProgBar value={s.kg} max={s.target} color={T.accent} height={5}/>
            </div>
          ))}
        </div>
      )}

      {tab==="weekly"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          <div style={{padding:22,borderRadius:20,background:T.accentD,border:"1px solid "+T.accentB}}>
            <Label>WEEKLY FITNESS SCORE</Label>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:76,color:T.text,lineHeight:1}}>
              82<span style={{fontSize:22,color:T.muted}}>/100</span>
            </div>
            <div style={{color:T.teal,fontWeight:600,fontSize:14,marginTop:6}}>⬆ +5 points vs last week</div>
          </div>
          {[
            {l:"Workouts Completed",v:"5/6",score:83,c:T.teal,icon:"💪"},
            {l:"Nutrition Adherence",v:"85%",score:85,c:T.accent,icon:"🥗"},
            {l:"Sleep Quality",v:"7.5h avg",score:78,c:T.purple,icon:"😴"},
            {l:"Water Intake",v:"2.8L avg",score:80,c:T.blue,icon:"💧"},
          ].map(item=>(
            <div key={item.l} style={{padding:18,borderRadius:16,background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <span style={{fontSize:18}}>{item.icon}</span>
                  <span style={{color:T.t2,fontSize:14}}>{item.l}</span>
                </div>
                <span style={{color:item.c,fontWeight:700}}>{item.v}</span>
              </div>
              <ProgBar value={item.score} max={100} color={item.c} height={5}/>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── TOOLS ── */
const ToolsScreen = ({profile}) => {
  const [tab,setTab] = useState("bmi");
  const [bmiW,setBmiW] = useState(profile.weight);
  const [bmiH,setBmiH] = useState(profile.height);
  const bmi = calcBMI(bmiW,bmiH);
  const bmiCat = getBMICat(bmi);

  const supplements = [
    {name:"Whey Protein",timing:"Post-workout",dose:"25–30g",benefit:"Muscle repair & growth",icon:"🥤",color:T.accent},
    {name:"Creatine Monohydrate",timing:"Daily (any time)",dose:"3–5g",benefit:"Strength, power & muscle",icon:"⚡",color:T.purple},
    {name:"Caffeine / Pre-Workout",timing:"30 min pre-training",dose:"150–300mg",benefit:"Energy, focus, performance",icon:"☕",color:T.yellow},
    {name:"Omega-3 Fish Oil",timing:"With meals",dose:"2–3g EPA/DHA",benefit:"Recovery, joints, heart",icon:"🐟",color:T.teal},
    {name:"Vitamin D3 + K2",timing:"Morning with food",dose:"2000–4000 IU",benefit:"Hormones, bones, immunity",icon:"☀️",color:T.yellow},
    {name:"Magnesium Glycinate",timing:"Before bed",dose:"300–400mg",benefit:"Sleep quality, recovery",icon:"💊",color:T.purple},
  ];

  const bmr = calcBMR(bmiW,bmiH,profile.age,profile.gender);
  const tdee = calcTDEE(bmr,profile.level);

  return (
    <div style={{overflowY:"auto",height:"100%",paddingBottom:90}}>
      <div style={{padding:"48px 22px 20px"}}>
        <Label color={T.yellow}>FITNESS TOOLS</Label>
        <BigTitle>TOOLKIT</BigTitle>
      </div>
      <div style={{padding:"0 22px 16px",display:"flex",gap:8}}>
        {[{k:"bmi",l:"BMI Calc"},{k:"supplements",l:"Supplements"},{k:"recovery",l:"Recovery"}].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} style={{
            flex:1,padding:"10px 4px",borderRadius:12,border:"1px solid "+(tab===t.k?T.yellow:T.border),
            background:tab===t.k?T.yellowD:T.surface,color:tab===t.k?T.yellow:T.muted,
            fontWeight:600,fontSize:12,cursor:"pointer"}}>
            {t.l}
          </button>
        ))}
      </div>

      {tab==="bmi"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:16}}>
          <Card>
            <BigTitle style={{fontSize:22,marginBottom:18}}>BMI CALCULATOR</BigTitle>
            <div style={{display:"flex",flexDirection:"column",gap:20}}>
              <SliderField label="Weight" unit="kg" value={bmiW} min={40} max={150} onChange={setBmiW}/>
              <SliderField label="Height" unit="cm" value={bmiH} min={140} max={220} onChange={setBmiH}/>
            </div>
            <div style={{marginTop:22,padding:22,borderRadius:18,textAlign:"center",background:bmiCat.color+"18",border:"1.5px solid "+bmiCat.color+"55"}}>
              <div style={{color:T.muted,fontSize:13,marginBottom:4}}>YOUR BMI</div>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:70,color:bmiCat.color,lineHeight:1}}>{bmi}</div>
              <div style={{color:bmiCat.color,fontWeight:700,fontSize:18,marginTop:6}}>{bmiCat.label}</div>
            </div>
          </Card>
          <Card>
            <BigTitle style={{fontSize:20,marginBottom:14}}>CALORIE TARGETS</BigTitle>
            {[{l:"BMR (Basal)",v:Math.round(bmr),c:T.muted},{l:"Maintenance (TDEE)",v:tdee,c:T.t2},{l:"Fat Loss",v:tdee-400,c:T.teal},{l:"Muscle Gain",v:tdee+300,c:T.accent}].map(r=>(
              <div key={r.l} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid "+T.border}}>
                <span style={{color:T.muted,fontSize:14}}>{r.l}</span>
                <span style={{color:r.c,fontWeight:700}}>{r.v} kcal</span>
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab==="supplements"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:12}}>
          <div style={{padding:14,borderRadius:14,background:T.accentD,border:"1px solid "+T.accentB,marginBottom:4}}>
            <div style={{color:T.accent,fontWeight:600,fontSize:13}}>💡 Evidence-based only. Consult your doctor before starting.</div>
          </div>
          {supplements.map(s=>(
            <div key={s.name} style={{padding:18,borderRadius:18,background:T.surface,border:"1px solid "+T.border}}>
              <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                <div style={{fontSize:26,flexShrink:0}}>{s.icon}</div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                    <div style={{fontWeight:700,color:T.text,fontSize:15}}>{s.name}</div>
                    <Pill label={s.dose} color={s.color} style={{flexShrink:0}}/>
                  </div>
                  <div style={{color:T.muted,fontSize:12,marginTop:4}}>🕐 {s.timing}</div>
                  <div style={{color:T.t2,fontSize:13,marginTop:6}}>✓ {s.benefit}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==="recovery"&&(
        <div style={{padding:"0 22px",display:"flex",flexDirection:"column",gap:14}}>
          {[
            {t:"😴 Sleep Optimization",c:T.purple,tips:["7–9 hours every night","Sleep between 10pm and 7am","Keep bedroom dark, cool (18–20°C)","Avoid screens 1 hour before bed","Magnesium 0.5mg before sleep"]},
            {t:"🧊 Cold Therapy",c:T.blue,tips:["Cold shower 2–5 min after training","Ice bath 10–15 min at 10–15°C","Reduces DOMS and inflammation","Improves CNS recovery","Use only after hard sessions"]},
            {t:"🧘 Active Recovery",c:T.teal,tips:["Yoga or mobility on rest days","Foam rolling 10–15 min","Light walk 20–30 min","Swimming — zero impact","Never fully sedentary on rest days"]},
          ].map(sec=>(
            <Card key={sec.t} style={{borderLeft:"3px solid "+sec.c}}>
              <div style={{color:sec.c,fontWeight:700,fontSize:15,marginBottom:14}}>{sec.t}</div>
              {sec.tips.map(tip=>(
                <div key={tip} style={{color:T.t2,fontSize:14,marginBottom:10,display:"flex",gap:10}}>
                  <span style={{color:sec.c,flexShrink:0}}>→</span>{tip}
                </div>
              ))}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── BOTTOM NAV ── */
const BottomNav = ({view,setView}) => {
  const tabs = [
    {k:"dashboard",icon:"🏠",l:"Home"},
    {k:"workout",icon:"💪",l:"Workout"},
    {k:"coach",icon:"🤖",l:"Coach"},
    {k:"diet",icon:"🥗",l:"Diet"},
    {k:"progress",icon:"📈",l:"Progress"},
  ];
  return (
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,
      background:"rgba(12,12,30,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid "+T.border,
      padding:"10px 8px 24px",display:"flex",justifyContent:"space-around",zIndex:100}}>
      {tabs.map(tab=>(
        <button key={tab.k} onClick={()=>setView(tab.k)} style={{
          display:"flex",flexDirection:"column",alignItems:"center",gap:3,
          border:"none",cursor:"pointer",padding:"6px 12px",borderRadius:14,
          background:view===tab.k?T.accentD:"transparent",transition:"background 0.2s",
          fontFamily:"Outfit,sans-serif"}}>
          <span style={{fontSize:20,opacity:view===tab.k?1:0.4,transition:"opacity 0.2s"}}>{tab.icon}</span>
          <span style={{fontSize:10,color:view===tab.k?T.accent:T.muted,fontWeight:view===tab.k?700:400,transition:"color 0.2s"}}>{tab.l}</span>
          {view===tab.k&&<div style={{width:14,height:2,borderRadius:2,background:T.accent}}/>}
        </button>
      ))}
    </div>
  );
};

/* ── MAIN APP ── */
export default function App() {
  const [profile,setProfile] = useState(null);
  const [view,setView] = useState("dashboard");
  const [workout,setWorkout] = useState(null);
  const [meals,setMeals] = useState(null);
  const [water,setWater] = useState(0.5);
  const [progress,setProgress] = useState({weightLog:[]});

  useEffect(()=>{
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `
      *{box-sizing:border-box;margin:0;padding:0}
      ::-webkit-scrollbar{width:2px}
      ::-webkit-scrollbar-thumb{background:#FF4D00;border-radius:2px}
      input,textarea,select,button{font-family:'Outfit',sans-serif;outline:none}
      input[type=range]{-webkit-appearance:none;appearance:none;height:4px;border-radius:2px;background:#1E1E38;cursor:pointer}
      input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#FF4D00;cursor:pointer}
      @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}
      @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    `;
    document.head.appendChild(style);
  },[]);

  const handleComplete = useCallback((data)=>{
    setProfile(data);
    setWorkout(getDayPlan(data, new Date().getDay()));
    setMeals(getMeals(data));
  },[]);

  const containerStyle = {
    background:T.bg,height:"100vh",fontFamily:"'Outfit',sans-serif",
    color:T.text,maxWidth:480,margin:"0 auto",position:"relative",overflow:"hidden",
    display:"flex",flexDirection:"column",
  };

  if(!profile) return (
    <div style={containerStyle}>
      <Onboarding onComplete={handleComplete}/>
    </div>
  );

  return (
    <div style={containerStyle}>
      <div style={{flex:1,overflow:"hidden",position:"relative"}}>
        {view==="dashboard" && <Dashboard profile={profile} workout={workout} meals={meals} water={water} setWater={setWater} setView={setView}/>}
        {view==="workout"   && <WorkoutScreen workout={workout} profile={profile}/>}
        {view==="diet"      && <DietScreen meals={meals} profile={profile}/>}
        {view==="coach"     && <CoachScreen profile={profile}/>}
        {view==="progress"  && <ProgressScreen profile={profile} progress={progress} setProgress={setProgress}/>}
        {view==="tools"     && <ToolsScreen profile={profile}/>}
      </div>
      <BottomNav view={view} setView={setView}/>
    </div>
  );
}