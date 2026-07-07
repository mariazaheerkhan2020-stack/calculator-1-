function press(value)
{
    document.getElementById("display").value += value;
}

function allClear()
{
    document.getElementById("display").value = "";
}

function deleteOne()
{
    var value = document.getElementById("display").value;

    document.getElementById("display").value = value.slice(0,-1);
}

function calculate()
{
    var value = document.getElementById("display").value;

    document.getElementById("display").value = eval(value);
}