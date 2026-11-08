import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'

//import that will enter the Warnings.cpp

function create_id_task(id_task: string) 
{
  let id : string = crypto.randomBytes(16).toString("ascii");
  id_task = id;

  return id_task;
}
function create_jsonc_task()
{
  const homedir = os.homedir();
  const dir_Htask = path.join(homedir, '.config', 'htask');
  const File_Json = path.join(dir_Htask, 'task.json')
   
  try {
    fs.mkdirSync(dir_Htask, {recursive: true});
    console.log(`Pasta criada com sucesso em: ${dir_Htask}`);

    fs.writeFileSync(File_Json, create_id_task("Osvaldo"));
  }
  catch (error){
    console.error('Erro ao criar a pasta:', error)
  }
}
function read_a_jsonc() 
{
	
}

create_jsonc_task();
