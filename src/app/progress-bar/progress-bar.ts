import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  imports: [],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.scss',
})
export class ProgressBar {
  
@Input() color: string = '#3b82f6';
@Input() current!: number;
@Input() total!: number;
radius: number = 50;
circumference: number = 2 * Math.PI * this.radius;

getProgress() {
  if (this.total === 0) {
    return 0; 
  } else {
    return (this.current / this.total);
  } 


}
getOffset() {
  return this.circumference - (this.getProgress() * this.circumference);  

} 



}