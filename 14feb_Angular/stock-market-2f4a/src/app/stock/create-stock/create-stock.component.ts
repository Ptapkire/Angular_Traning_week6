import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { Validators, FormBuilder } from '@angular/forms';
import { Stock } from 'src/app/model/stock';

let counter=1;

@Component({
  selector: 'app-create-stock',
  templateUrl: './create-stock.component.html',
  styleUrls: ['./create-stock.component.css']
})
export class CreateStockComponent implements OnInit {
   private stock: Stock;
   public stockForm!: FormGroup;
  
  constructor(private fb:FormBuilder) {
    this.createForm();
    this.stock = new Stock('Test'+ counter++, 'TST', 20, 10, 'ABCD');
    
  }

  createForm(){
     this.stockForm=this.fb.group({
        name: [null,Validators.required],
        code:[null,[Validators.required,Validators.minLength(2)]],
        price:[0,[Validators.required,Validators.min(0)]],
        notablePeople: this.fb.array([])
     });
  }

  loadStockFromServer(){
     this.stock=new Stock('Test' +counter++,'TST',20,10,'ABCD');
     const stockFormModel = Object.assign({},this.stock);
     delete stockFormModel.previousPrice;
     delete stockFormModel.favorite;
     this.stockForm.setValue(stockFormModel);
  }

  patchStockForm(){
    this.stock=new Stock(`Test ${counter++}`, 'TST', 20, 10,'ABCD');
    this.stockForm.patchValue(this.stock);
  }

  get notablePeople():FormArray{
        return this.stockForm.get('notablePeople') as FormArray;
  }

  addNotablePerson(){
    this.notablePeople.push(this.fb.group({
      name:['', Validators.required],
      title:['',Validators.required]
    }));
  }

  removeNotablePerson(index:number){
      this.notablePeople.removeAt(index);
  }

  resetForm(){
    this.stockForm.reset();
  }

  ngOnInit(): void {
  }
  onSubmit(){
     this.stock=Object.assign({},this.stockForm.value);
      console.log('Stock Form value', this.stockForm.value);
   }

  
}
