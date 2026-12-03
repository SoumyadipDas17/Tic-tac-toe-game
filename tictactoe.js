a=prompt("Enter the name of the first player:");
b=prompt("Enter the name of the second player:");
btn11=document.querySelector("#btn11");
btn12=document.querySelector("#btn12");
btn13=document.querySelector("#btn13");
btn21=document.querySelector("#btn21");
btn22=document.querySelector("#btn22");
btn23=document.querySelector("#btn23");
btn31=document.querySelector("#btn31");
btn32=document.querySelector("#btn32");
btn33=document.querySelector("#btn33");
change="X";
player1=[];
player2=[];
winpossibility=[[11,12,13],[21,22,23],[31,32,33,],[11,21,31],[12,22,32],[31,32,33],[11,22,33],[13,22,31]];
check=(player,pid)=>{
    
    for (i of winpossibility)
    {
        if (i.every((item)=>player.includes(item)))
        {   if (pid==1){
            alert(a);
                }
            else{
                alert(b);
            };
            window.location.reload();
        }
    }
}
active=1;
btn11.onclick=()=>
{
    id=11;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn11.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn11.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};


btn12.onclick=()=>
{
    id=12;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn12.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn12.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};


btn13.onclick=()=>
{
    id=13;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn13.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn13.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};
btn21.onclick=()=>
{
    id=21;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn21.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn21.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};
btn22.onclick=()=>
{
    id=22;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn22.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn22.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};
btn23.onclick=()=>
{
    id=23;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn23.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn23.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};
btn31.onclick=()=>
{
    id=31;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn31.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn31.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};
btn32.onclick=()=>
{
    id=32;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn32.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn32.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }

};
btn33.onclick=()=>
{
    id=33;
    if (active==1)
    {
        if (player1.includes(id)||player2.includes(id))
        {
            alert("Entry all ready done");
        }
        else
        {
            btn33.innerText="X";
            player1.push(id);
            active=2;
            check(player1,1);
        }
    }
    else
    {
        if (player1.includes(id) || player2.includes(id))
        {
            alert("Entry all ready done by anyone of the player");
        }
        else
        {
            btn33.innerText="O";
            player2.push(id);
            active=1;
            check(player2,2);
        }
    }
};
