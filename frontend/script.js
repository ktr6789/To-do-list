const list = document.querySelector('#task-list');

function createTask(name, desc, date) {
    const listElement = document.createElement("li");
    const elementContainer = document.createElement('div');
    
}

const dialog = document.querySelector('#task-add-dialog')
// Selector called on dialog rather than document (searches through children elements)
const form = dialog.querySelector('form')

form.addEventListener('submit', (event) => {
    const formdata = new FormData(form)
    form.reset();

    if (event.submitter.value === 'cancel') {
        return;
    }

    const taskName = formdata.get('task-name');
    const taskDescription = formdata.get('task-description') || null;
    const taskDueDate = formdata.get('do-by-date') || null;

    createTask(taskName, taskDescription, taskDueDate);
})

dialog.addEventListener('close', () => {

})
