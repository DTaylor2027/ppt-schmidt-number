// verify.mjs | Dylan Taylor | Nonmaximal Schmidt number of PPT states
// ECMAScript 2020 BigInt, no packages. See equations (2), (6), (7).
// All real-valued quantities use integers in units of 1/Q.
const Q = 10n ** 12n, half = Q / 2n, t = 7n * Q / 10n;
const min = (...xs) => xs.reduce((a,b) => a < b ? a : b);
const max = (...xs) => xs.reduce((a,b) => a > b ? a : b);
const positive = a => max(0n,a);
function check(ok) { if (!ok) throw Error("incomplete certificate"); }
function ceil(a,b) { check(a>=0n && b>0n); return (a+b-1n)/b; }
const mul = (a,b) => ceil(a*b,Q), div = (a,b) => ceil(a*Q,b);
const sq = x => mul(x,x);
function root(n) {
  check(n>=0n);
  if (n<2n) return n;
  let r = 1n << BigInt((n.toString(2).length+1)>>1);
  for (;;) {
    const s = (r+n/r)/2n;
    if (s>=r) return r;
    r=s;
  }
}
const upperRoot = x => root(Q*x)+1n, lowerRoot = x => root(Q*x);
// Exact sign of p(u), with positive denominator (d+1)d^2 Q^4.
function cost(d,m,a,b,u) {
  const y=positive(m*Q-b), h=d*d*Q*Q;
  return (d+1n)*((d*Q-a)**2n*(Q-u)*(Q-3n*u)+h*u*(2n*Q-u))
    -(d-1n)*(h*Q*Q+2n*(Q-u)*y*y*Q);
}
function enclose(d,m,L,u) {
  const v=Q-u, k=(d+m)/2n, S=d*d+m*m, q=(S+2n*d)/4n;
  const e=Q-L, D=lowerRoot(e), h=Q+D;
  const F=max(div(sq(Q-D),D), div(2n*Q,lowerRoot(Q-ceil(L,2n)))-2n*Q);
  const G=min(k*F, mul(L,(k-1n)*Q+div(Q,D)),
    max(mul(t,k*L),sq(upperRoot(F)+upperRoot(mul(t,k*positive(L-t))))));
  const R=div(L,h), h2=h*h/Q;
  // (3+D)/(1+D)^2 decreases in D.
  const J=mul(mul(R,div(3n*Q+D,h2)),upperRoot(ceil(L,2n)));
  const O=min(sq(R)+G+ceil(sq(J),2n),
    sq(R)+4n*sq(div(L,h2))+sq(J+mul(R,upperRoot(ceil(L,4n))))+ceil(sq(F),4n));
  const Jstar=div(Q+div(upperRoot(2n*Q),D),Q+lowerRoot(2n*Q)*D/Q);
  function mixed(lambda,E) {
    const z = d*Jstar+div(mul(lambda,O),2n*e);
    return div(4n*d*(mul(E,z)-d*Q),lambda*lambda/Q);
  }
  const P=min(mixed(8n*Q/5n,4954n*Q/1000n),mixed(2n*Q,739n*Q/100n));
  const B=ceil(739n*d*d*Q**3n,100n*e*e);
  const A=upperRoot(2n*S*Q+2n*mul(u,P)+mul(sq(u),B));
  const C=positive(S*half-upperRoot(ceil(S*G,2n)));
  const r=upperRoot(q*Q);
  check(A>r && C<=S*Q);
  return (v*S+u*C/Q)*Q/r-A-F-mul(positive(div(3n*Q,A)-v*Q/r),G);
}
const leaves=["d,m,depth,left,right,cap,lower"], dims=["d,rows,cost,tangent,min_lower"];
for (let d=11n; d<=63n; d++) {
  const right=d*(Q-root((d-1n)*Q*Q/(d+1n)));
  check(right<Q);
  let rows=0, rejects=0, proofs=0, smallest=null;
  function visit(m,a,b,depth) {
    let lo=0n, hi=Q/8n;
    check(cost(d,m,a,b,hi)<0n);
    if (cost(d,m,a,b,0n)<0n) {
      rejects++;
      leaves.push([d,m,depth,a,b,"",""].join(","));
      return;
    }
    for(let i=0;i<27;i++) {
      const mid=(lo+hi)/2n;
      if(cost(d,m,a,b,mid)<0n) hi=mid;
      else lo=mid;
    }
    check(cost(d,m,a,b,lo)>=0n && cost(d,m,a,b,hi)<0n);
    const gap=enclose(d,m,b,hi);
    if (gap>Q/1000n) {
      proofs++;
      smallest=smallest===null?gap:min(smallest,gap);
      leaves.push([d,m,depth,a,b,hi,gap].join(","));
      return;
    }
    const mid=(a+b)/2n;
    check(depth<22 && a<mid && mid<b);
    visit(m,a,mid,depth+1);
    visit(m,mid,b,depth+1);
  }
  for(let m=d%2n; m<=d; m+=2n) {
    rows++;
    visit(m,0n,right,0);
  }
  dims.push([d,rows,rejects,proofs,smallest].join(","));
}
// Control points in section 9. The exact smaller P at L=0 is 1977 d^2/320.
const controls=["d,m,cost_num,cost_den,square_num,square_den"];
for(let d=6n;d<=10n;d++) {
  const m=d%2n, S=d*d+m*m, q=(S+2n*d)/4n;
  const a=cost(d,m,0n,0n,Q/10n), b=(d+1n)*d*d*Q**4n;
  const c=(2n*S*40000n+52381n*d*d)*q-36100n*S*S, e=40000n*q;
  check(a>0n && c>20n*e);
  const gcd=(x,y)=>y===0n?x:gcd(y,x%y);
  const g=gcd(a,b), h=gcd(c,e);
  controls.push([d,m,a/g,b/g,c/h,e/h].join(","));
}

// Audit complete coverage of the partition and verify the reported minima.
let index=1, totalCost=0, totalProof=0, totalRows=0, minimum=null;
for (let d=11n;d<=63n;d++) {
  const stop=d*(Q-root((d-1n)*Q*Q/(d+1n)));
  let rows=0, rejects=0, proofs=0, least=null;
  for(let m=d%2n; m<=d; m+=2n) {
    rows++;
    let next=0n;
    while(next<stop) {
      const row=leaves[index++].split(",");
      const [dd,mm,depth,a,b]=row.slice(0,5).map(BigInt);
      check(dd===d && mm===m && depth<=22n && a===next && a<b && b<=stop);
      check(cost(d,m,a,b,Q/8n)<0n);
      if(row[5]==="") {
        check(row[6]==="" && cost(d,m,a,b,0n)<0n);
        rejects++;
      } else {
        const cap=BigInt(row[5]), gap=BigInt(row[6]);
        check(0n<cap && cap<=Q/8n && cost(d,m,a,b,cap)<0n);
        check(gap>Q/1000n && enclose(d,m,b,cap)===gap);
        least=least===null ? gap : min(least,gap);
        proofs++;
      }
      next=b;
    }
  }
  check(dims[Number(d)-10]===[d,rows,rejects,proofs,least].join(","));
  totalRows+=rows; totalCost+=rejects; totalProof+=proofs;
  minimum=minimum===null?least:min(minimum,least);
}
check(index===leaves.length && totalRows===1020 && totalProof===830 && totalCost===921);
check(minimum===1121954569n && dims.length===54 && controls.length===6);

// Use: node verify.mjs > intervals.csv
//      node verify.mjs dimensions > dimensions.csv
//      node verify.mjs controls > controls.csv
// Each invocation recalculates and validates all rows before printing.
const files=new Map([["intervals",leaves],["dimensions",dims],["controls",controls]]);
const name=process.argv[2] || "intervals";
check(files.has(name));
process.stdout.write(files.get(name).join("\n")+"\n");
