const WH={
  get(k,d=null){try{return JSON.parse(localStorage.getItem("WH_"+k))??d}catch{return d}},
  set(k,v){localStorage.setItem("WH_"+k,JSON.stringify(v))},
  toast(msg){const t=document.querySelector(".toast");if(!t)return;t.textContent=msg;t.style.display="block";clearTimeout(t._x);t._x=setTimeout(()=>t.style.display="none",2200)},
  points(){return Number(window.__WH_POINTS__||0)},
  async refreshPoints(){
    const client=window.SF_SUPABASE;
    if(!client){return this.points()}
    const {data,error}=await client.rpc("get_my_points");
    if(!error && data!=null){window.__WH_POINTS__=Number(data)||0}
    return this.points();
  },
  async addPoints(n,reason){
    const amount=Number(n);
    if(!Number.isFinite(amount)||amount<=0) throw new Error("Invalid reward amount");
    const client=window.SF_SUPABASE;
    if(!client) throw new Error("Secure reward service is not connected");
    const {data,error}=await client.rpc("grant_game_reward",{p_points:Math.floor(amount),p_reason:String(reason||"Game reward").slice(0,120)});
    if(error) throw error;
    window.__WH_POINTS__=Number(data)||0;
    this.toast(`+${amount} points • ${reason||"Reward"}`);
    return this.points();
  },
  currency(n){return new Intl.NumberFormat("en-BD",{style:"currency",currency:"BDT",maximumFractionDigits:0}).format(n)}
};
document.addEventListener("DOMContentLoaded",()=>{try{WH.refreshPoints()}catch(_){}});