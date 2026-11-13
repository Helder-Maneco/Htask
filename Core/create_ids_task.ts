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
  const file_Json = path.join(dir_Htask, 'task.json')
   
  try {
    fs.mkdirSync(dir_Htask, {recursive: true});
    console.log(`Pasta criada com sucesso em: ${dir_Htask}`);

    fs.writeFileSync(file_Json, create_id_task("Osvaldo"));
  }
  catch (error){
    console.error('Erro ao criar a pasta:', error)
  }
  return file_Json;
}

function read_a_jsonc():void 
{
  try
  {
    const file_path = create_jsonc_task();

    const data = fs.readFileSync(file_path, "utf8")
  
    console.log("\nConteúdo do arquivo task.json => ", data);
  }
  catch(error){
    console.error('Erro ao ler o arquivo JSON:', error)
  }

}
