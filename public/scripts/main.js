import { formatDate, formatPrice }  from "./utils.js";


const $tableBody = document.querySelector("#productos-table")
const $reloadBtn = document.getElementById('reload-btn');
const $statusMessage = document.getElementById('status-Message') ;


const showError = (message)=>{
    $statusMessage.innerHTML = `
        <div class="error-message">${message}</>
    `;

    $tableBody.innerHTML = `
        <tr>
            <td colspan="5"> Error al cargar datos </td>
        </tr>
    `;
}