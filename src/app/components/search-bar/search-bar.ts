import { Component, Input, input, Output,EventEmitter} from '@angular/core';
import { Auto } from '../../interfaces/auto';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  imports: [CurrencyPipe],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  @Output() onselectAuto = new EventEmitter<Auto>();
  @Input() autos:Auto[] = [];
  selectedAutos:Auto[] = [];
  SelectAutoList(brand:string){
    this.selectedAutos = this.autos.filter(auto => auto.brand.toLowerCase().startsWith(brand.toLowerCase()));
 
    //console.log(this.selectedAutos);
    }
    ShowDetails(auto:Auto){
      this.onselectAuto.emit(auto);}
}
