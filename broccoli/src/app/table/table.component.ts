import { Component, OnInit } from '@angular/core';
import { downloadFile } from '../download-file';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

class Row {
  data : string[]

  constructor(columns : any[]) {
    this.data = columns.map((column) => "");
  }
}

@Component({
  standalone: true,
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
  imports: [CommonModule, FormsModule]
})

export class TableComponent {
  constructor() {
    document
      .getElementsByTagName("body")[0]
      .addEventListener('click', (event) => {
        this.editColumnTitleIndex = -1;
      }
    )

    //Table starts with 1 column and 1 row
    this.addColumn();
  }

  tableName : string = "";

  columns : string[] = [];
  rows : Row[] = [];
  firstRowOrColumn = true;

  editColumnTitleIndex = -1;

  selectedFile = null;

  spellcheckActive : boolean = JSON.parse(localStorage.getItem("spellchecker"));

  trackByIndex(col, row = undefined) {
    return () => { return `c_${col}-r_${row}` }
  }

  editColumnTitle(index, event) {
    event.stopImmediatePropagation();
    this.editColumnTitleIndex = index;
  }

  addColumn(columnTitle : string = "New Column") {
    if(this.rows.length == 0 && this.firstRowOrColumn){
      this.firstRowOrColumn = false;
      this.addRow();
    }

    this.columns.push(columnTitle)

    let a = this.rows.map((row) => {
      for (let i = row.data.length; i < this.columns.length; ++i) {
        row.data.push("")
      }
    })
  }

  removeColumn(i : number) {
    this.columns.splice(i,1);
    for(var j = 0; j < this.rows.length; j++){
      this.rows[j].data.splice(i,1);
    }

    if(this.columns.length == 0){
      this.rows.splice(0, this.rows.length);
      this.firstRowOrColumn = true;
    }
  }

  addRow() {
    if(this.columns.length == 0 && this.firstRowOrColumn){
      this.firstRowOrColumn = false;
      this.addColumn();
    }

    this.rows.push(new Row(this.columns));
  }

  removeRow(i : number) {
    this.rows.splice(i,1);
  }

  saveTable(){
    let columns = this.columns;
    let rows = this.rows;

    var fileContent = JSON.stringify( { columns, rows } );

    var fileToDownload = new Blob([fileContent], {type: "application/json;charset=utf-8"});
    
    if(this.tableName != ""){
      downloadFile(fileToDownload, this.tableName+".json");
    }else{
      downloadFile(fileToDownload, "Broccoli_NewTable.json");
    }
  }

  onFileSelected(event){
    this.selectedFile = event.target.files[0];
    //Should Show or Enable the "Open Table" Button
  }

  openTable(){
    if(this.selectedFile != null){
      if(confirm("Are you sure you want to open this table?\n\nATTENTION: opening a file resets the page, make sure to save your work before proceeding!\n\nPress 'Ok' to open, or 'Cancel' to be able to save first.")){
        let fr = new FileReader();
  
        fr.onload = (e : any) => {
          let loadedFile = JSON.parse(e.target.result);
  
          this.columns = loadedFile.columns;
          this.rows = loadedFile.rows;
          
          //Table name = uploaded file name, minus the ".json"
          this.tableName = this.selectedFile.name.substring( 0, this.selectedFile.name.length - 5);
        };
    
        fr.readAsText(this.selectedFile);
  
        //Should clear Input Field File
        //Should Hide or Disable the "Open Table" Button
      }else{
        return;
      }
    }

  }

  Templates(templateName : string = "Debug"){

    switch(templateName){
      case "Debug":
          this.columns = [];
          this.rows = [];

          this.addColumn("Debug");

          this.addRow();
        break;

      case "CharDialogue":
          this.columns = [];
          this.rows = [];

          this.addColumn("Character");
          this.addColumn("Line")

          this.addRow();
        break;

      case "Caretos":
          this.columns = [];
          this.rows = [];

          this.addColumn("Ficheiro");
          this.addColumn("Título");
          this.addColumn("Ficha Técnica");
          this.addColumn("Descrição");

          this.addRow();
        break;
    }

  }


}
