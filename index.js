import { Command } from 'commander';
import inquirer from 'inquirer';
import fs from 'fs';
const program = new Command();
const questions = [
  {
    type: 'input',
    name: 'title',
    message: "What's course title?",
  },
  {
    type: 'number',
    name: 'price',
    message: "What's course price?",
  },

];
const filePath = './courses.json';

program
  .name('CodeZone-Courses')
  .description('CLI to make courses from CodeZone')
  .version('1.0.0');

program
  .command('add')
  .alias('a')
  .description('Add a new course')
  .action(() => {

    inquirer
      .prompt(questions)

      .then((answers) => {
        if (fs.existsSync(filePath)) {
          fs.readFile(filePath, 'utf8', (err, fileContent) => {
            if (err) {
              console.error(err);
              process.exit();
            }
            console.log(fileContent);
            const fileContentAsJson = JSON.parse(fileContent);
            fileContentAsJson.push(answers);
            fs.writeFile(filePath, JSON.stringify(fileContentAsJson), 'utf8', () => {

              console.log('Course added successfully!');
            });
          });
        } else {
          fs.writeFile(filePath, JSON.stringify([answers]), 'utf8', (err) => {

            console.log('Course added successfully!');
          });
        }
      });
  });



program
  .command('list')
  .alias('l')
  .description('list all courses')
  .action(() => {
    fs.readFile(filePath, 'utf8', (err, fileContent) => {
      if (err) {
        console.log(err);
        process.exit();
      }
    console.table(JSON.parse(fileContent)); 
  })
});
program.parse(process.argv);