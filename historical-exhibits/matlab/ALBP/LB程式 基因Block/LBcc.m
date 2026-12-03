function cc = LBcc(f,chromosome) %½ü½Lªk


cc=[];
f = f/sum(f); %¾÷²vÅv­«
for i=1:chromosome
    P = rand();
    d = 1;
    c = f(1);
    while c < P
        d = d+1;
        c = c+f(d);
    end
    cc = [cc d];
end