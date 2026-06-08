let totalKas = 0;

function tambahData() {
    const nama = document.getElementById("nama").value;
    const jumlah = document.getElementById("jumlah").value;

    if(nama === "" || jumlah === ""){
        alert("Lengkapi data terlebih dahulu!");
        return;
    }

    const tabel = document.getElementById("tabelData");

    const row = tabel.insertRow();

    row.insertCell(0).innerHTML = nama;
    row.insertCell(1).innerHTML = "Rp " + Number(jumlah).toLocaleString("id-ID");
    row.insertCell(2).innerHTML = '<span class="lunas">Lunas</span>';

    const btnHapus = document.createElement("button");
    btnHapus.innerText = "Hapus";

    btnHapus.onclick = function(){
        totalKas -= Number(jumlah);
        document.getElementById("totalKas").innerHTML =
            totalKas.toLocaleString("id-ID");
        row.remove();
    };

    row.insertCell(3).appendChild(btnHapus);

    totalKas += Number(jumlah);

    document.getElementById("totalKas").innerHTML =
        totalKas.toLocaleString("id-ID");

    document.getElementById("nama").value = "";
    document.getElementById("jumlah").value = "";
}