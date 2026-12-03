// Animation time advances only while the quilt is playing and no photo is open.
export class QuiltClock {
 constructor(reduced=false){this.time=0;this.playing=!reduced;this.open=false;this.speed=1;this.last=null;}
 tick(now){const dt=this.last===null?0:Math.max(0,Math.min(64,now-this.last));this.last=now;if(this.playing&&!this.open)this.time+=dt*this.speed;return this.time;}
}
export function tileTime(cell,time){return cell.frozenAt??time;}
export function protect(cell,time){if(cell&&cell.frozenAt==null)cell.frozenAt=time;}
export function release(cell,time){if(cell?.frozenAt!=null){cell.start+=time-cell.frozenAt;cell.frozenAt=null;}}
export function visiblePhoto(cell,time){if(!cell.old)return cell.photo;return (tileTime(cell,time)-cell.start)/1400<.5?cell.old:cell.photo;}
export function exchange(a,b,time){if(!a||!b||a===b||a.old||b.old||a.frozenAt!=null||b.frozenAt!=null)return false; a.old=a.photo;b.old=b.photo;[a.photo,b.photo]=[b.photo,a.photo];a.start=b.start=time;return true;}
export function neighbor(index,delta,length){return (index+delta+length)%length;}
