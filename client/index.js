/* Vulfinder sidebar. Source: frontend/src. AGPL-3.0-only. */
window.__ModuleLoader__.load({id:'dsh-vulfinder',factory:(require)=>{var module={exports:{}};var exports=module.exports;var Wr=Object.create;var At=Object.defineProperty;var Vr=Object.getOwnPropertyDescriptor;var _r=Object.getOwnPropertyNames;var Gr=Object.getPrototypeOf,jr=Object.prototype.hasOwnProperty;var Xr=(e,a)=>{for(var o in a)At(e,o,{get:a[o],enumerable:!0})},Fo=(e,a,o,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let n of _r(a))!jr.call(e,n)&&n!==o&&At(e,n,{get:()=>a[n],enumerable:!(r=Vr(a,n))||r.enumerable});return e};var he=(e,a,o)=>(o=e!=null?Wr(Gr(e)):{},Fo(a||!e||!e.__esModule?At(o,"default",{value:e,enumerable:!0}):o,e)),Kr=e=>Fo(At({},"__esModule",{value:!0}),e);var Ps={};Xr(Ps,{apply:()=>Ss,inject:()=>ws,name:()=>Cs,placementStore:()=>be});module.exports=Kr(Ps);var Le=he(require("react"),1);var zo=he(require("react"),1);var Bo="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAAAAAAAAQCEeRdzAAAQAElEQVR4nL16B1hUabomatvhdt47c2e6pyftPLfDju3tHm1H2zZhQBQkSVCyRMkigiAZlKQgOeeiyDlKlKAIIhkFFFCUpEhQUKDqvP9+p5S+s7d3d+7szN3zPP9zqk5VnfOF932/7zunpKT+k9u6deve4PdvrH9D6tChgxtdnN1d8vKqylNSyvtiYwsHKsqbaxMTkuy//PLzj3R1daX+5V9+vu7dd9+V+tWvfiW1Zs2a/+xl/mu2tWvXSoyXlt79h6DAyFwf30zOzimbGVllMkOrXGZgkcOOn0hixuZJLDGxZFT2oOxm/vvvvPNPb23c+G/r+I0/B21r+eO8Q//fnKILSYw3MTaUi4wqmtMyTCKj88WWZ8tg4VDGzOxKmYXDFZz1alqxda1bOqoVz5KTK6Y3bfr249VzrFv378auXfsqk6uBobX2v8x4Ovc6fm9ubrrrYmC+SEYxlNk757FLQcUsKqZsPi6+tD88PK/P01u4YGAaB32zbO60W/3SCZNElpOdF2VubqPj5xeaGRqSkHvhfKDfrp27NvLn++CDD6Q+/vijH6+zCs9/6LbmdY7/8IffvhEZmXvvsOJ5lpBYMujvH+iirqa6defO7evCQoM/uXdv1K2xofVhaXEdvM+ncpqGAmgZp3N+fins5o0+NvZgko2NTrI7vcOsuLBBFBUVey46SngjOSmvy9nZ23/Dhg2fvr7eun+oA6tRMTQ0PubmGs8qr9Rf3rTpm/Wrn2toaB1LjM+dqq9tZQ9HHrG2lh5kCEtgauKPfQphsLeP4LDycoVBvMJEyyLG2MqV0hYWEZbDbnffZS+eLbDernssP692RlNT5yh/TuLI+v+TPf/PDly6GGzd2tpZ/eGH70uOf/LJL6UcHZ3lGuu72Nz0LOMNY4zjmFiEZ7NzeDI2jYNy7igrbQMTccDyMhgT4+nkHPp7xrip8SmR6OVLMeNEYsawPDU2xepqOpisrPwe/vwE2/W0/n6Gr6rEL37xizc//fQTKXl5hR8iI5Iri4tq+3NyqidL8hs4Mp6MeQHRyyVMT8yRA8/wZGIep09dRllJE/r77mPi0ThGh8dxs/kuhgYmsDD/Ao/HZrG88AIrL16Qc2z5VksfS03Jqdi1c/dvVq/7D3FiNQtnzpzVbWnuYxOPHrOFuXnWVN/GhgfGMHZ/hlDyEo8ejKOnox9tLd1ovdGDxvpWdLb3obqqDbU1t9B8vRvdHXdwb3CEvtOPnvYRcMsrmH3yDDNTz1FTeR1CQRlrbuplQYHRke+//97f7wQv3fxeSUnl3641drOZx9MUcQras0UxVsTc/MwCGq/2oL2tB8UlzbgQUASz05lQ1orEUe1wHFEPwba9Htgh4w2F45Ewp88CQ0rR2NCBocFhys4wZWUIi5SRxfkFzD+d48RLL8TkIPP1CQp+ZcXfQWxSUAmh/P3DYsdGpyjT3PLSwiLGH8zg7u1HuN54CyXlN+EdWAcV/TTu8LEU7DociC17XLBXIRhKuqmQPx7NHTwaip2yPtgtFwQZtUQcVo+Fq1cubt28DSIz7g48xMuFl8SXFWBlmVtaWFipq7nF5OSUdvxlIP/W6EtS99lnn0pVXmnMqK1q4ckqYmIxEXEERYUNLDmzE9YutTiilcqpGaRxB1VCcEA5GMq6KVA3TOdU9AWc6gkh1I2yaGVCTiMKMvS5moGQnE3mFMi5vPxrGL57H203BglKzwhWSxJOPBgeZ0FB0RGvbXnzbzJ+Vf95HMbFCfKjIrKXhMl14omHz+hiIxAIaxGTfhfmjrWQ10zg1Awp+upRUNBMgJJOClT0BDiqz680PjOS90o6qRJHlHSSIaMSCnVyWM0gnZNWiORCw8sx0DuCzrYhLFEmHt1/KsrNqkdeXlnRF198/u4rNPwN1Xq11J8753Wxp3OILb9Y5GafvEBZYQsLCi1DfM4YzM5WUUTjoEaRPqwRA7nj8dwRrSSJQ8p6qfySOKFCexW9NChqJ0NBKxmqBhmcok4Sd0gtCnx2NAyF3F7FSC44rByDt0dQUtiBkcFpEoJucX5uLSsuunr397//7x+8duKvE3oVb998++2/VlfeEBEexSTh3MPhh/C5VMxSCqdhea4acsfiKaLpnIJWIscbaeZYhSOUgZPkmObJHBylCMtrJZCxybRSwC+5Y3HgYaVmmEnciMOR4/HkhIDTMCInlKKQmFiLG0238fD+lESheCjd7hlhTk5eAbxNf7XIvUbOG++887ZUfLzAa/DOfUmRejQyiUvBNUgm4538miVwUDUQ8hHkZNWi4RHcDYNTRTC2K8PF2LvwjxmAd2gPHSuGhnEWtM1zYeNWLzGauIEz3tdhYn+FyBwj4ctRckKVMilHmUxLqUdX+z0iNa9Mi2K+ThQW1Ay99/77/0uA/68OvP32Wzz23a81dLOFmfmVZGEz4nMn4RvRBX3rQli51PEKw8kdi5UYZ+vRQOQNh1dIN4KT7yOAHLgUfxfhaaNwC2wnp1vh6HuThxtlKZ7OQXLrWE3ZSCVYJfLBkIiAgm4aZ2CeSlBtRUNtPxXGeW747ihLF1Yuujo57f7oow+l/iqUVguXu8d5m8S4YhYbWyfyjehEWMpdgkYWHM43Q8ciDzw0DhFxNYwzOWXdZAl8LJ3r4Bt5B4EJQwhKHIZ3WC+pVB30bV5lgucEH2UynFPSTeZUyWhF7USOJ/5R4gOf1f2KkfD2zEb3rWGSVI440YTvd1qLI4TXWVJqQe3P/vnj1WD/1Ik1a1559tvf/e690pL6xz2dg+zc+Qqx56VGwn0lbzQ5kc3xKZfXjOeXRB7JAZ4LPM45PatC+ETehsOF5tfqkyKpB7yBaoZC7JXzode8ApE60Z4nvDxxQ5UU6dCxcKifyYKqWRwEqVWYG3+GsrJWWEY0wTZ7VOwTf50dU1M9+DrQPy1wqwd37Nizpav9NhNmt3B25zLgEdRCKpMgURxlvRQiIem4RjRPQBw3yaHO8yIUNeMkUVbmJZSMJWxzrwibzvG4P2acATXjXFjo+0NHn9TLKFuiQrzMHiIuKJFCyepGwavyMdzLJmEa1gwXnxxYB16BSUQPbJIGlp0FfTjn6On/Ckb/m/lhlSDycvJfZ+fUi7198xAR30wQKCEZTOJ41eGNP0oQUKDoa5rmkGGZsDfyh5YRFSxDKlikMGoGGdAwypAUMdrjODmmI1GmbHicjoCn1WXsVyEZJQLz3z2sHg1FkuD9quHQD7wB18IxaBFvlFwqoeVbD72AG3ApnFhxyhxi530jcl9j56cZWCXHl1/+6weXgnMmfXwy2YXgG5yCdopEMnmiUSQ5FcK8KkmnllkBThjEINUvFgrHqP+h41qmuZSVbDI6m5zLhia91jHLhYFVAZ0jG9EB2Xje2QY9vSgJxLTJMSXtJCpu4ZQFajMss3Am8z7cS6eg53cVX223hsJpOo9/64qm91UWHJKQ85oDP83AarXbvv2HX4dFFK04OsWwk/ZlHF+E+IhKHDAi0uokQcskk1qIZMT6CTDZfwcGJ1NwWDUUuub5OEHGGpBa6ZzMhR69N7YthtmZUvpNNtIiCknfF3AlvRKycv7Qt8glp3NwQCkY6iTLe9XDYJf5AIYhndiqFootWy3xzXdW3J5DjlxGTv3j/fsO/Okvbf1xoyJBM+rHkp7D3MxUztomhMkpeopP2BTyROReOSDkVKmqqp0gUtL+KLUEozduQbwwDXfPfBiqXYSpZQ4szlbAzr0GRvRbQ1q2btU4da4chmbZqCtqBFuaAxMvIDOmEKYGUdC3LORUtOPpvOl0rST8oOKPnbrROOqQh/2y56GqFSc+JO/LRYTnP9HU1Nz22t71/9EByQFdHc394RHlz/+83Z6TljnHkepQilMkWNeg6PP9joJGAjQIOl4JBfAoKIS1MB0nYlNhHRILE+sE2DhUwdW/EXaulbB0KIWzTwOsHYphYZWOOy2dWHg4gq7rN5AYk4yanFK4uRbhGHFFg5RJ27wAMkeCcUAzFPvUA7Bb2gXyKkFQocZvx97zLCKieElNTXULb+v69evflKgpvZAYr6mpsT06tmpZUT2BSct4iPfJuvLYl/QwZDx0LfOxR/Yy9M7E40xpMdxSitDadRdTU9Po7RqAX1oJtGOTYeyWDXfvRnhebIKdcyk8A67hJBUov/MFaMgrgK6KMaR3HseWP8lh63cysDJygK0dCQKpFc8JHYtiHFQOwZbvbbH/kBe354AbDitegqpmjFj6oB85kT9zRP7wBt7mN9988xUXZGT2fZmUVD2rciyJySr4i6QPuHObt1lDVT+Z0iqQtACaJvnQO52EU8UFCEioxP27k/ALiIerUxAuuAVDEJSE4txamAgyYe1eCG+/Jjh7V8PRtQIeLlkQRuQiwMYZevqeOK7nD6dzCbjkG4cNX/yAE2onoWOYyMOJskFFj0Tiz9ttsX23CyHBg3eCk5G7AEX1cPH+Q/4sJCR31t7e4ZDE+D27d30WF1/6SOVYHJM94r+yQ9qZ27rDEdL7TpOaUAEySJfASJfI5lBcBtuQPJQUNEFGwRhauk6wd4zAQYWzOKJ4GrkhAuRW1EM/MgOOTuVw8a6E/dk85GfW4FEfVelLQkyOz0DPLAYffKaNOApERUEtNv52I0xNw2B4qoxInU1VW4izTsQzVR+qxA7clu/tuS3bHbhde104WQU/8Q973Jm7h5BFRkQbSZWVXbu6fZcL27zNYXnzNjtu30FX2JyKR1x8A2l9NvQsCZeKMRJoWOQWIDKmAnv3a8PFLQIVVd1IFtagu28MO+R9cEjVG6MDD+CUXwibcwLY2grhYJ+KquIGLD6ZxDaZc6Q80dit5IstCpchfdiFZmoOluoncEI/COZnq2FgU4TD1O1eDq3DnZ4nyM5ogbtbOgyNQ7H3gDP37RYbbqe00/Kvf68vio0tWZIKCspa2rHrNHfWMWXZ3SNDXFU5yPX1zCEjq0PSv5g51UBeNQF6vgK4lV+FhYUv5OWNIRIxIncIlPWDERBajO8OeuI3WxyQmdGApPabiEovRP/NXgz19IE9e4ph2h8xz8A+43T8cPQybAQPoGSegrH7k6wqqwAOTkU0JFXD5EwZZKm4qWoG0vD/EE+nxHg4wg86L9DcNCSKj61EanIdczwby/Lzq2ulKsqrHfJyGljL9SHW1/WYtbWOsf6+aebhKYQMabulawN0TxZCKyAF9tlFOLhbC3ExWVh4yXDc6CLUT6fhB41I7KdBXjvwFkISGpHY3oqmjnYwbhFsfprWEyxPPYJ74i1cqplE+NVHcK54jLPxN8FeLqK5tg3mpFg2bnUwsivHQbUIbD/oB1lFH0RElCI8LB+VFZ2sovQWq6/r4hrqO0dzc4oub9jwxw+k3nvvXVIg7f3h4fExaYKy8fy82gl31yjR19/ZsL0KF6BtU4qTDvUwvkySWVgKB+dkVJfWYva5GFdqKtEz/hCnUu7AWdgFl7JxDdcOGwAACnFJREFU5NUP4fK1q7jd0y0xXjzzGOCdeDGDblKt8t4naB9/iZgrg+jrGgF7Oo7zfqWwdKmBg98N6FoXU+DCsUc+GHuVYrBXMQw/+0wNvr6Jy/n5xW5a2tpfHDiw/931618X47fffltS1d599x3JTdeC/OwDrl7Zom0ywdz3+5xwSDMaOjbl0LTNw6mqCthHXkFvzzA/MaG88Q5csu8gtfcFrlGqSzufoKr3Hi5eKQebeQLu+QxejI/i2f17WJx4SFCaxsuxB3g+0I+V7i4sd7UjLjiHhp8cuIV1w/Z8IzRJrncc8sEPBy9xyvrp0KKZQ1EvXWR+OhlhoSE6q60bv6h+rZH68MMP+dL8Fn/0N7/+dG1IqKBdSTeNKelliHdQGjduPS1xYq9CKFQ9Y3G66gqC069hYeopMDOHG80D6OkdxfTwBMYfTODC1Rrc6urETG83hjJz8LKkHLOZuehJTMHy9CQw+RBEMqCtDfP1jchPLoVj0HWYupRTtrPJ2BQo6CRiz5FQTtOsCPq2pVCgueGYRTl3OaoWNtYWsq+bz1fV+K233pJ0docPyfxSmFlx08i+mGlal4r5IV1JV0ipDMGh47HQtM6DjHI0tEkqzfLykV1Ui+WBe2CDgxDfvYc7/f3wJuOzq6rAlp/jDlXpxbQssLIr/GLP8ouxSNHHkwmI7g0A/X0Yv96C6Ih8muh8oW6WAROXahiTaFh6XsVuqsgm567CzL0JcpphBKtITsf+KgT5PcunbW1W54JXOJLes+uXVVf7Hpi61zN9x2rRPiUfKBlkQpVaZDnNZChTIbPyacXxUxXYutMVdjEpcKqrgANVZE/KiAtBxqOoEFcryNixUYCgM9vdiaWcAnDkAEf141lpBZafUgZmH2OZYCV+9ABscRpJQZFQM0uDW+wgHEO7cCaoA8etM7FTzg/WfrdgeK4OVudr4e8vYMcscjhd5yYmLOlbVj2qLHkKJPUxzZqCjJJ6I7cadsK1cdnVO42ZOuXRSUugYpgBaaUgKNF+Pw0eCanVGB99hGvN7TgSEAZ9Bx903WpBf0MjFhuaKBv9r4wjQ5enJzBbWQUx1Y6VnELM37qFlblpcERqJiZ1mptAahxF3bsGHoJRnA3vgX1IF0zcruKwTgyklYNwwqkW1v6tML/YziqqO0RpOddXdJwbRCf9b7LMwqbeT375cykprePHD8Tk3WZK1pUi96AryC25AZMLN6hwUSGzLsXW/R7YfMAX531TJMTl7xjMPZ6DpxsVpD0OuOwairmONiLthERp2AvqNhdnSR6fYWWW5PN2H8RDd8lo/k70kkRSa0toWNF2hq5HNbyzp3CaIu9A87Tp+QYomqRAWjEE+49GQftMBc7FD+IMZcctvJFLSq3kDL2v4+iZMvGllDZmoK+/R6qrq9/NS9ALZevSlZDQPIRkdcEqtA/mfi2w8L8JGa0EbNphi6ePn2Dx+SLmZ+ZJIofQ3tJH1TgRFpYR8POKhqfjRaREC9He2Iy7HZ142NuDlYkxjpufwQqR91pZJTzJWdlDNvjDl1o4aJwIj+wxuApHYB3cRasdMtph2CLtDnnNFKiaZsE+5jZcBSNwTh2Cc8o9qFqlwTy4D3p2aStesc3MyspGU6qluc3GNbGDuedOLGlaJcAqpAUOySNwoB+fCu2GnlczTrsJJA8pmIjWighXSpoRHVkMHb2LaG8eBLcsRvvNfqhruMLMxAfX6jpRkVOBm/mlGC2uwGBGPuIDk3BEyRkXvDOoB6qFvHkC3LJG4Zz+AI7JQ9h/PALfbnOCNJFXWS8DJ9yq4Fv8GC7koGv6fZxN6odtbB9MnLM5B/9CcVzRAFNVVtog9dWXn/8sv6Jj4kx8Dwu48lTsKLwPw8vdcKEfuWQ/QrCgGakJeaR6vYgrqkbLzTvw5uFDPZOpWQSiwjPJOQ4zU/N4/vQFBMklSIjLQytl6Oy5WFiaXoCrnRdCQmlC0/GGIL4SpWVdMHNNxYXiKTgKhuFMU5i8UTx2Hb7IHVKNI+MpWwVjsI2+DWuqD37l0zjpX0dZ6IPF5SaRS0wbi4hKCpeQ+M233pKSlZX5XVZ+TYvZxRq45DwUW8ffhQk5YRTYgfPhxRjpv4fi4loYFudByykQafFFNKCEwss9Fdrablh89hzTkzOkkDPo676HP27QwqbNFvh+uwM2fmMAA+2T+OorLXyzyQqqqh4kUvNwv5iJU7HtuFT3HC65Y1Cmxk/DPgO67uVwSBuC4cVbMApohW/pJNz5TITX43Jur8grZxiREfEx69e/nus//vi/SYqYt1+Q49mQGmYZWL3sUvwU5rED8I+shpXlRSrjaZgYncGN1h5cv34LGYIKmJj44Y8bDbDha0P4+yVRFniJf4rBOyPYf8AR335rSE7oY9N3prCyCMSu3Tb4/AsN6k6DCYagIagfG7eZ4nQc78QcfMqnYJvQjYDKSQpcM8wjehBY+xTBDXOwShgURydXcwG5vUthlWPMzu6M0uupbP2PjzePa2rtSyjq5uVJ7JvewRmHt6G7exBNVzvw6a91oavjAmeHAHxBkUxOLCYsJ+B/bNDH1xuNERuTL1Eo/jlZ6/VeGBr5QUnZmXp5ZxzX9EMbjZJuRPhtO5yhr++Pgb4R3LzRQ87r47udTpA3ToBfxQRC6ucQXD9LsOqFV+EDRDQ/w7n8cXbsbA4LSqphDumDLLO8Y/q7zZt+9uOdlI8++kjqnXfekfRD/pdCTt0bmWaxwlqRXfrQsmdsg2jh6awoXVgrNjrhCo2j1tzloBzx8uIL8a7d5tj83UmKrAN27TJHaXE9Xj5fQnvbbSqyd+HtLcCmrWeQlFiCB8OPcKu1GwpK7lSQ0tFLgZl4OEkD0QXK4klOwSSOIj3DGywKvT6/4pjaIfYsfrjiWfFYdD6xaSFBUNZ9Ka15oayhr9vghOHW11V43ertFL6hk7x8/71/koqOT4sJzr/NfIsfMOfoa4wixSYeTjEe46MjE4xbWmEFedXsd79X5bb/YLeydZv58iefKqx4esSImUgknhp/yj+9JGVaRk/HbYiXlrmx0Qnx4/HH4oW5eTH/pGdh7tlKQ13byp+2GIv2aQfBObtfFNQ0J7pYPcHU7QTs6LlC5iroYb4Zncw/5Rp78ni2ober46tPP/nFj3eB/sNdIUlTt0bygueDp6dMVWWDfVJislJWVp7xtabu7r6eYdZ8rWsxXVjUFRiYfM/FNY3JyTuzzz9XY998a8w2fG3MsjIqWXCQkGUIr7D7Q4/Y7JNZNnB7hCUnldJnVay26ibz9kpkaYJyRplhKqpezD+0mIUW3maChjGWklXZ6hcQXXA5rrgrLiEtQJiWrh+XkhcblyAw2rRp82rAf3pXjqcBf4uCxxQ1d2teT/yvf7BGSkNDfa2ZmdWGAwdkfsv/x2HLls3rbWys/ywUZloODIxGV1e3VmRl1XfU1rYOh4RmTfr5ZbyIjy9dycyseZmYWDYdGpY/GhdXOpSSWtGVJqyu7ewcFD54MHHe0fGcmq6O1tdWllYqmhrHpPkI84/nfv7Pf/E/in+P9Zp1f/mvkdfb/wSW0/o1bM307gAAAABJRU5ErkJggg==";function Dt({size:e=20}){return zo.default.createElement("img",{src:Bo,alt:"",width:e,height:e,draggable:!1,style:{display:"block",flexShrink:0}})}var t=he(require("react"),1);var Ie=he(require("react"),1);var Ft=require("react");var Ho=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Nt=(...e)=>e.filter((a,o,r)=>!!a&&a.trim()!==""&&r.indexOf(a)===o).join(" ").trim();var Ka=require("react");var qo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Oo=(0,Ka.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:o=2,absoluteStrokeWidth:r,className:n="",children:s,iconNode:u,...l},x)=>(0,Ka.createElement)("svg",{ref:x,...qo,width:a,height:a,stroke:e,strokeWidth:r?Number(o)*24/Number(a):o,className:Nt("lucide",n),...l},[...u.map(([b,v])=>(0,Ka.createElement)(b,v)),...Array.isArray(s)?s:[s]]));var y=(e,a)=>{let o=(0,Ft.forwardRef)(({className:r,...n},s)=>(0,Ft.createElement)(Oo,{ref:s,iconNode:a,className:Nt(`lucide-${Ho(e)}`,r),...n}));return o.displayName=`${e}`,o};var Be=y("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);var Za=y("ArrowDownUp",[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"m21 8-4-4-4 4",key:"1c9v7m"}],["path",{d:"M17 4v16",key:"7dpous"}]]);var Ja=y("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);var _e=y("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var Ya=y("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var ca=y("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var Je=y("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Ge=y("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var Ae=y("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var ze=y("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);var He=y("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);var qe=y("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);var pa=y("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var Qa=y("CopyCheck",[["path",{d:"m12 15 2 2 4-4",key:"2c609p"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Ra=y("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Ye=y("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var ma=y("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var va=y("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var et=y("FileArchive",[["path",{d:"M10 12v-1",key:"v7bkov"}],["path",{d:"M10 18v-2",key:"1cjy8d"}],["path",{d:"M10 7V6",key:"dljcrl"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01",key:"gkbcor"}],["circle",{cx:"10",cy:"20",r:"2",key:"1xzdoj"}]]);var sa=y("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var at=y("FileWarning",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var ga=y("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var xa=y("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var tt=y("FolderSync",[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5",key:"1dkoa9"}],["path",{d:"M12 10v4h4",key:"1czhmt"}],["path",{d:"m12 14 1.535-1.605a5 5 0 0 1 8 1.5",key:"lvuxfi"}],["path",{d:"M22 22v-4h-4",key:"1ewp4q"}],["path",{d:"m22 18-1.535 1.605a5 5 0 0 1-8-1.5",key:"14ync0"}]]);var ot=y("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);var rt=y("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);var st=y("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);var De=y("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var ha=y("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var ue=y("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var na=y("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);var Oe=y("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);var ba=y("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var la=y("MessageSquareText",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M13 8H7",key:"14i4kc"}],["path",{d:"M17 12H7",key:"16if0g"}]]);var La=y("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var nt=y("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Ia=y("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var ia=y("OctagonAlert",[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]]);var lt=y("PanelTop",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}]]);var it=y("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);var dt=y("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);var ya=y("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var Ne=y("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var ka=y("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var ut=y("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);var ft=y("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var Ca=y("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var Pe=y("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var wa=y("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var da=y("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var ct=y("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var pt=y("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var mt=y("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var Qe=y("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var je=y("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var Xe=y("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var Sa=y("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);var vt=y("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);var Se=y("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Uo({task:e,demo:a,busy:o,error:r,onConfirm:n,onClose:s}){let u=(0,Ie.useId)(),l=(0,Ie.useId)(),x=(0,Ie.useRef)(null),b=(0,Ie.useRef)(null);return(0,Ie.useEffect)(()=>{let v=document.activeElement;return b.current?.focus(),()=>{v?.isConnected&&v.focus()}},[]),Ie.default.createElement("div",{className:"vf-dialog-backdrop",onClick:v=>{v.target===v.currentTarget&&!o&&s()}},Ie.default.createElement("div",{ref:x,className:"vf-delete-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":u,"aria-describedby":l,"aria-busy":o,onKeyDown:v=>{if(v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),o||s()),v.key==="Tab"){let C=[...x.current?.querySelectorAll("button:not(:disabled)")??[]];if(!C.length){v.preventDefault();return}let M=C[0],c=C[C.length-1];v.shiftKey&&document.activeElement===M?(v.preventDefault(),c.focus()):!v.shiftKey&&document.activeElement===c&&(v.preventDefault(),M.focus())}}},Ie.default.createElement("h3",{id:u},"\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F"),Ie.default.createElement("p",{className:"vf-delete-task-name"},e.title||e.goal||"\u672A\u547D\u540D\u4EFB\u52A1"),Ie.default.createElement("p",{id:l},a?"\u53EA\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u4E0D\u66F4\u6539\u78C1\u76D8\u6587\u4EF6\u3002":"\u5C06\u7EC8\u6B62\u8BE5\u4EFB\u52A1\u53CA\u5176\u5173\u8054\u4F1A\u8BDD\uFF0C\u5E76\u4ECE\u5217\u8868\u79FB\u9664\u3002\u6574\u4E2A\u4EFB\u52A1\u76EE\u5F55\u4F1A\u79FB\u5165\u539F\u5B58\u50A8\u4F4D\u7F6E\u7684 .trash\uFF0C\u6587\u4EF6\u4ECD\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\u3002\u5916\u90E8\u5DE5\u4F5C\u533A\u548C\u4F1A\u8BDD\u5386\u53F2\u4F1A\u4FDD\u7559\u3002"),r&&Ie.default.createElement("p",{className:"vf-delete-error",role:"alert"},r),Ie.default.createElement("div",{className:"vf-dialog-actions"},Ie.default.createElement("button",{ref:b,disabled:o,onClick:s},"\u53D6\u6D88"),Ie.default.createElement("button",{className:"vf-danger-button",disabled:o,onClick:n},o?Ie.default.createElement(ue,{size:13,className:"vf-spin"}):Ie.default.createElement(Qe,{size:13}),o?"\u6B63\u5728\u79FB\u5165\u2026":r?"\u91CD\u8BD5\u79FB\u5165":"\u79FB\u5165\u56DE\u6536\u7AD9"))))}var d=he(require("react"),1);var Fe={main:{label:"\u4E3B\u5BF9\u8BDD",short:"\u4E3B\u5BF9\u8BDD",tone:"main"},planner:{label:"Planner",short:"\u89C4\u5212",tone:"planner"},builder:{label:"Builder",short:"\u6784\u5EFA",tone:"builder"},worker:{label:"Worker",short:"\u63A2\u7D22",tone:"worker"},verifier:{label:"Verifier",short:"\u590D\u6838",tone:"verifier"},subagent:{label:"\u5B50\u4EE3\u7406",short:"\u5B50\u4EE3\u7406",tone:"subagent"}};function Me(e){return!Number.isFinite(e)||e<=0?"0":e>=1e9?`${(e/1e9).toFixed(2)}B`:e>=1e6?`${(e/1e6).toFixed(e>=1e8?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e5?0:1)}k`:String(Math.round(e))}function ge(e,a="\xA5"){return!Number.isFinite(e)||e<=0?`${a}0.00`:e>=100?`${a}${e.toFixed(2)}`:e>=1?`${a}${e.toFixed(2)}`:e>=.01?`${a}${e.toFixed(3)}`:e>=1e-4?`${a}${e.toFixed(4)}`:`<${a}0.0001`}function to(e){if(typeof e!="number"||!Number.isFinite(e)||e<=0)return"\u2014";let a=Math.round(e/1e3);if(a<60)return`${a}s`;let o=Math.floor(a/60),r=a%60;if(o<60)return`${o}m${String(r).padStart(2,"0")}s`;let n=Math.floor(o/60),s=o%60;return`${n}h${String(s).padStart(2,"0")}m`}function za(e){if(!Number.isFinite(e)||e<=0)return"0%";let a=e*100;return a>=99.95?"100%":a>=10?`${a.toFixed(1)}%`:a>=.1?`${a.toFixed(1)}%`:"<0.1%"}var Pa=204,gt=104,xt=18,Eo=40,$o=22,Bt=28,Wo=5;function Jr(e){if(!e.length)return{cards:[],edges:[],width:480,height:240};let a=new Map(e.map(c=>[c.id,c])),o=new Map,r=[];for(let c of e)if(c.parentId&&a.has(c.parentId)&&c.parentId!==c.id){let L=o.get(c.parentId)??[];L.push(c),o.set(c.parentId,L)}else r.push(c);let n=new Set,s=(c,L)=>{n.add(c.id);let i=(o.get(c.id)??[]).filter(N=>!n.has(N.id)),p=[],k=[];for(let N of i)(o.get(N.id)??[]).filter(j=>!n.has(j.id)).length>0?p.push(N):k.push(N);for(let N of p)n.add(N.id);for(let N of k)n.add(N.id);let T=p.length>1?Math.min(4,L):L,h=p.map(N=>s(N,T)),z=gt,m=[],w=0,A=0;if(h.length>0){z+=Eo;let N=0;for(let W=0;W<h.length;W+=1){let j=h[W];W>0&&(N+=xt*1.8),m.push({box:j,rx:N,ry:z}),N+=j.w,A=Math.max(A,j.h)}w=N,z+=A}let B=[],H=0;if(k.length>0){z+=Eo;let N=Math.min(L,k.length),W=Math.ceil(k.length/N);H=N*Pa+(N-1)*xt;for(let j=0;j<W;j+=1){let Q=k.slice(j*N,(j+1)*N),Z=Q.length*Pa+(Q.length-1)*xt,X=(H-Z)/2,E=z+j*(gt+$o);for(let J=0;J<Q.length;J+=1)B.push({node:Q[J],rx:X+J*(Pa+xt),ry:E})}z+=W*gt+(W-1)*$o}let _=Math.max(Pa,w,H),U=(_-w)/2;for(let N of m)N.rx+=U;let S=(_-H)/2;for(let N of B)N.rx+=S;return{node:c,w:_,h:z,selfX:(_-Pa)/2,selfY:0,leafGrid:B,branchChildren:m}},u=[];for(let c of r)n.has(c.id)||u.push(s(c,Wo));for(let c of e)n.has(c.id)||u.push(s(c,Wo));let l=[],x=new Map,b=(c,L,i)=>{let p={node:c.node,x:L+c.selfX,y:i+c.selfY,w:Pa,h:gt};l.push(p),x.set(c.node.id,p);for(let k of c.branchChildren)b(k.box,L+k.rx,i+k.ry);for(let k of c.leafGrid){let T={node:k.node,x:L+k.rx,y:i+k.ry,w:Pa,h:gt};l.push(T),x.set(k.node.id,T)}},v=Bt,C=0;for(let c=0;c<u.length;c+=1){let L=u[c];c>0&&(v+=xt*2),b(L,v,Bt),v+=L.w,C=Math.max(C,L.h)}let M=[];for(let c of l){let L=c.node.parentId;if(!L)continue;let i=x.get(L);if(!i)continue;let p=i.x+i.w/2,k=i.y+i.h,T=c.x+c.w/2,h=c.y,z=Math.max(24,h-k),m=Math.min(z*.48,64);M.push({id:`${L}->${c.node.id}`,sourceId:L,targetId:c.node.id,path:`M ${p} ${k} C ${p} ${k+m}, ${T} ${h-m}, ${T} ${h}`,tone:c.node.role})}return{cards:l,edges:M,width:Math.max(v+Bt,480),height:Math.max(C+Bt*2,260)}}function Yr({node:e,report:a,onClose:o}){let r=a.symbol||"\xA5",n=Fe[e.role]??Fe.subagent,s=Math.max(0,e.totalCostWithPlan-e.apiCost);return d.default.createElement("aside",{className:"vf-detail vf-cost-detail","aria-label":"\u4F1A\u8BDD\u8D39\u7528\u8BE6\u60C5"},d.default.createElement("div",{className:"vf-detail-head"},d.default.createElement("span",{className:`vf-cost-role-pill tone-${n.tone}`},d.default.createElement("span",{className:"vf-cost-badge-inline"},e.badge),n.label),d.default.createElement("span",{className:"vf-muted"},e.priced?ge(e.cost,r):"\u672A\u5B9A\u4EF7 / \u514D\u8D39"," \xB7 ",Me(e.totalTokens)," tok"),d.default.createElement("button",{"aria-label":"\u5173\u95ED\u8BE6\u60C5",onClick:o},d.default.createElement(Se,{size:14}))),d.default.createElement("h3",null,e.title),e.subtitle&&d.default.createElement("p",{className:"vf-cost-detail-sub"},e.subtitle),d.default.createElement("div",{className:"vf-cost-detail-meta"},d.default.createElement("code",null,e.id),d.default.createElement("span",null,"\u8017\u65F6 ",to(e.durationMs)),d.default.createElement("span",null,e.calls," \u6B21\u8C03\u7528"),e.cacheHitRate>0&&d.default.createElement("span",null,"\u7F13\u5B58\u547D\u4E2D ",za(e.cacheHitRate))),d.default.createElement("div",{className:"vf-cost-detail-grid"},d.default.createElement("div",null,d.default.createElement("small",null,"\u8F93\u5165 (\u975E\u7F13\u5B58)"),d.default.createElement("strong",null,Me(e.input))),d.default.createElement("div",null,d.default.createElement("small",null,"\u7F13\u5B58\u8BFB\u53D6"),d.default.createElement("strong",null,Me(e.cacheRead))),d.default.createElement("div",null,d.default.createElement("small",null,"\u8F93\u51FA",e.reasoning>0?" (\u542B\u601D\u8003)":""),d.default.createElement("strong",null,Me(e.output),e.reasoning>0?` / ${Me(e.reasoning)}`:"")),d.default.createElement("div",null,d.default.createElement("small",null,"\u672C\u4F1A\u8BDD\u82B1\u8D39"),d.default.createElement("strong",{className:"is-money"},e.priced?ge(e.cost,r):"\u672A\u5B9A\u4EF7"))),s>1e-4&&d.default.createElement("p",{className:"vf-muted vf-cost-detail-note"},"\u5176\u4E2D API \u6309\u91CF ",ge(e.apiCost,r)," \xB7 \u8BA2\u9605\u7B49\u503C"," ",ge(s,r)),e.descendantCount>0&&d.default.createElement("div",{className:"vf-cost-subtree-row"},d.default.createElement("span",null,"\u542B ",e.descendantCount," \u4E2A\u5B50\u4F1A\u8BDD\u5408\u8BA1\uFF1A"),d.default.createElement("strong",null,Me(e.subtreeTokens)," tok \xB7"," ",ge(e.subtreeCost,r))),e.byModel.length>0&&d.default.createElement("div",{className:"vf-cost-models-block"},d.default.createElement("div",{className:"vf-section-heading"},"\u6309\u6A21\u578B\u62C6\u5206"),d.default.createElement("div",{className:"vf-cost-model-table"},e.byModel.map(u=>d.default.createElement("div",{className:"vf-cost-model-row",key:u.key},d.default.createElement("span",{className:"vf-cost-model-name",title:u.key},d.default.createElement("b",null,u.model),u.provider&&d.default.createElement("small",null,u.provider)),d.default.createElement("span",{className:"vf-cost-model-tok"},Me(u.totalTokens)," \xB7 ",u.calls," \u6B21"),d.default.createElement("span",{className:"vf-cost-model-money"},u.priced?ge(u.cost,r):"\u672A\u5B9A\u4EF7"))))))}function Vo({report:e,loading:a,error:o,onRefresh:r}){let[n,s]=(0,d.useState)("tree"),[u,l]=(0,d.useState)("all"),[x,b]=(0,d.useState)("cost"),[v,C]=(0,d.useState)(null),[M,c]=(0,d.useState)(null),[L,i]=(0,d.useState)(!1),[p,k]=(0,d.useState)(!0),T=(0,d.useRef)(null),[h,z]=(0,d.useState)({x:16,y:16,scale:.92}),m=(0,d.useRef)(null),w=e?.sessions??[],A=(0,d.useMemo)(()=>{let f=new Set(w.map(q=>q.parentId).filter(Boolean));return w.filter(q=>!q.isRoot&&!q.live&&!f.has(q.id)&&q.totalTokens===0&&q.cost===0).length},[w]),B=(0,d.useMemo)(()=>{if(!p||A===0||A>=w.length)return w;let f=new Set(w.map(q=>q.parentId).filter(Boolean));return w.filter(q=>q.isRoot||q.live||f.has(q.id)||q.totalTokens>0||q.cost>0)},[w,p,A]),H=e?.symbol||"\xA5",_=(0,d.useMemo)(()=>Jr(B),[B]),U=M??v,S=(0,d.useMemo)(()=>{let f=new Set;if(!U)return f;let q=new Map(B.map(de=>[de.id,de])),$=q.get(U);for(;$&&!f.has($.id);)f.add($.id),$=$.parentId?q.get($.parentId):void 0;for(let de of B)de.parentId===U&&f.add(de.id);return f},[U,B]),N=(0,d.useCallback)((f="comfortable")=>{let q=T.current;if(!q)return;let $=q.clientWidth,de=q.clientHeight;if(!$||!de)return;let me=$/_.width*.94,ce=Math.min($/_.width,de/_.height)*.94,ve=f==="all"?Math.min(1,Math.max(.35,ce)):Math.min(1,Math.max(.62,me)),ye=_.cards.find(Ee=>Ee.node.isRoot)??_.cards[0],se=_.width*ve<=$?($-_.width*ve)/2:ye?$/2-(ye.x+ye.w/2)*ve:16;z({x:se,y:16,scale:ve})},[_]);(0,d.useEffect)(()=>{if(n==="tree"&&B.length>0){let f=requestAnimationFrame(()=>N("comfortable"));return()=>cancelAnimationFrame(f)}},[n,e?.taskId,B.length,N]),(0,d.useEffect)(()=>{C(null)},[e?.taskId]);let W=f=>{z(q=>{let $=Math.min(1.8,Math.max(.35,q.scale*f)),de=T.current;if(!de)return{...q,scale:$};let me=de.clientWidth/2,ce=de.clientHeight/2;return{scale:$,x:me-(me-q.x)/q.scale*$,y:ce-(ce-q.y)/q.scale*$}})},j=f=>{f.target.closest("button")||(m.current={x:f.clientX,y:f.clientY,vx:h.x,vy:h.y},f.currentTarget.setPointerCapture(f.pointerId))},Q=f=>{let q=m.current;q&&z($=>({...$,x:q.vx+f.clientX-q.x,y:q.vy+f.clientY-q.y}))},Z=f=>{if(!f.ctrlKey&&!f.metaKey){z(q=>({...q,x:q.x-f.deltaX,y:q.y-f.deltaY}));return}f.preventDefault(),W(f.deltaY<0?1.12:.89)},X=(0,d.useMemo)(()=>v?B.find(f=>f.id===v)??null:null,[v,B]),E=(0,d.useMemo)(()=>{let f=u==="all"?[...B]:B.filter(q=>q.role===u);return x==="cost"?f.sort((q,$)=>$.cost-q.cost||$.totalTokens-q.totalTokens):x==="tokens"?f.sort((q,$)=>$.totalTokens-q.totalTokens||$.cost-q.cost):x==="calls"&&f.sort((q,$)=>$.calls-q.calls||$.totalTokens-q.totalTokens),f},[B,u,x]);if(a&&!e)return d.default.createElement("div",{className:"vf-empty",role:"status"},d.default.createElement(ue,{className:"vf-spin",size:24}),d.default.createElement("p",null,"\u6B63\u5728\u805A\u5408\u9879\u76EE\u4F1A\u8BDD\u8D39\u7528\u2026"));if(o&&!e)return d.default.createElement("div",{className:"vf-empty"},d.default.createElement(qe,{size:26}),d.default.createElement("strong",null,"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8D39\u7528\u7EDF\u8BA1"),d.default.createElement("p",null,o),d.default.createElement("button",{type:"button",className:"vf-text-button",onClick:r},d.default.createElement(Ne,{size:13})," \u91CD\u8BD5"));if(!e||B.length===0)return d.default.createElement("div",{className:"vf-empty"},d.default.createElement(qe,{size:26}),d.default.createElement("strong",null,"\u6682\u65E0\u4F1A\u8BDD\u8D39\u7528\u8BB0\u5F55"),d.default.createElement("p",null,"\u4EFB\u52A1\u542F\u52A8\u5E76\u4EA7\u751F\u6A21\u578B\u8C03\u7528\u540E\uFF0C\u8FD9\u91CC\u4F1A\u6309\u5BF9\u8BDD\u5C55\u793A Token \u7528\u91CF\u4E0E\u82B1\u8D39\u3002"));let J=e.totals,le=J.cost>0,D=Math.max(...B.map(f=>f.costShare),.001),re=Math.max(...B.map(f=>f.tokenShare),.001),ie=Math.max(0,J.totalCostWithPlan-J.apiCost);return d.default.createElement("div",{className:"vf-cost-root"},d.default.createElement("section",{className:"vf-cost-hero","aria-label":"\u9879\u76EE\u603B\u8D39\u7528"},d.default.createElement("div",{className:"vf-cost-hero-top"},d.default.createElement("div",{className:"vf-cost-total-block"},d.default.createElement("span",{className:"vf-cost-eyebrow"},d.default.createElement(qe,{size:12}),"\u9879\u76EE\u603B\u82B1\u8D39",!e.meterAvailable&&d.default.createElement("em",{className:"vf-cost-warn-pill"},"\u672A\u68C0\u6D4B\u5230 cost-meter \u8D26\u672C"),e.meterAvailable&&J.unpricedSessionCount>0&&d.default.createElement("em",{className:"vf-cost-muted-pill",title:"\u90E8\u5206\u5BF9\u8BDD\u4F7F\u7528\u4E86\u514D\u8D39\u6216\u672A\u914D\u7F6E\u5355\u4EF7\u7684\u6A21\u578B"},"\u542B ",J.unpricedSessionCount," \u4E2A\u672A\u5B9A\u4EF7\u4F1A\u8BDD")),d.default.createElement("div",{className:"vf-cost-total-row"},d.default.createElement("strong",{className:"vf-cost-total-amount"},J.cost>0?ge(J.cost,H):e.meterAvailable?`${H}0.00`:"\u2014"),ie>1e-4&&d.default.createElement("span",{className:"vf-cost-plan-split"},"API ",ge(J.apiCost,H)," \xB7 Plan"," ",ge(ie,H)))),d.default.createElement("div",{className:"vf-cost-kpis"},d.default.createElement("div",{className:"vf-cost-kpi"},d.default.createElement("span",null,"\u603B Token"),d.default.createElement("b",null,Me(J.totalTokens))),d.default.createElement("div",{className:"vf-cost-kpi"},d.default.createElement("span",null,"\u7F13\u5B58\u547D\u4E2D"),d.default.createElement("b",null,za(J.cacheHitRate))),d.default.createElement("div",{className:"vf-cost-kpi"},d.default.createElement("span",null,"\u5BF9\u8BDD\u6570"),d.default.createElement("b",null,J.sessionCount)),d.default.createElement("div",{className:"vf-cost-kpi"},d.default.createElement("span",null,"\u6A21\u578B\u8C03\u7528"),d.default.createElement("b",null,J.calls.toLocaleString("zh-CN")))),d.default.createElement("div",{className:"vf-cost-toolbar-actions"},d.default.createElement("div",{className:"vf-mode",role:"group","aria-label":"\u8D39\u7528\u89C6\u56FE\u5207\u6362"},d.default.createElement("button",{type:"button","aria-label":"\u6811\u72B6\u56FE","aria-pressed":n==="tree",className:n==="tree"?"is-active":"",onClick:()=>s("tree"),title:"\u4F1A\u8BDD\u6811\u72B6\u56FE"},d.default.createElement(ot,{size:13})),d.default.createElement("button",{type:"button","aria-label":"\u660E\u7EC6\u8868","aria-pressed":n==="list",className:n==="list"?"is-active":"",onClick:()=>s("list"),title:"\u4F1A\u8BDD\u8D39\u7528\u6392\u884C"},d.default.createElement(ha,{size:13}))),A>0&&d.default.createElement("button",{type:"button",className:`vf-cost-chip-btn ${p?"is-active":""}`,onClick:()=>k(f=>!f),title:p?"\u5DF2\u9690\u85CF 0 Token \u7684\u7A7A\u5B50\u4F1A\u8BDD\uFF0C\u70B9\u51FB\u663E\u793A\u5168\u90E8":"\u70B9\u51FB\u9690\u85CF 0 Token \u7684\u7A7A\u5B50\u4F1A\u8BDD"},p?`\u5DF2\u9690\u85CF ${A} \u4E2A\u7A7A\u4F1A\u8BDD`:`\u9690\u85CF\u7A7A\u4F1A\u8BDD (${A})`),e.byModel.length>0&&d.default.createElement("button",{type:"button",className:`vf-cost-chip-btn ${L?"is-active":""}`,onClick:()=>i(f=>!f),"aria-expanded":L},d.default.createElement(Ye,{size:12}),"\u6A21\u578B (",e.byModel.length,")",L?d.default.createElement(Je,{size:12}):d.default.createElement(Ge,{size:12})),d.default.createElement("button",{type:"button",className:"vf-icon-button vf-cost-refresh","aria-label":"\u5237\u65B0\u8D39\u7528",title:"\u5237\u65B0\u8D39\u7528\u7EDF\u8BA1",onClick:r},d.default.createElement(Ne,{size:12,className:a?"vf-spin":""})))),e.byRole.length>0&&d.default.createElement("div",{className:"vf-cost-dist"},d.default.createElement("div",{className:"vf-cost-dist-bar","aria-hidden":"true"},e.byRole.map(f=>{let q=le?f.costShare:f.tokenShare;if(q<=0)return null;let $=Fe[f.role]??Fe.subagent;return d.default.createElement("span",{key:f.role,className:`vf-cost-dist-seg tone-${$.tone}`,style:{width:`${Math.max(q*100,1.5)}%`},title:`${$.label} (${f.count}): ${Me(f.totalTokens)} \xB7 ${ge(f.cost,H)} (${za(q)})`})})),d.default.createElement("div",{className:"vf-cost-dist-legend"},e.byRole.map(f=>{let q=Fe[f.role]??Fe.subagent,$=u===f.role&&n==="list";return d.default.createElement("button",{key:f.role,type:"button",className:`vf-cost-legend-item ${$?"is-active":""}`,onClick:()=>{n==="list"?l(de=>de===f.role?"all":f.role):(s("list"),l(f.role))},title:"\u70B9\u51FB\u7B5B\u9009\u8BE5\u89D2\u8272\u7684\u5BF9\u8BDD\u660E\u7EC6"},d.default.createElement("i",{className:`tone-${q.tone}`}),d.default.createElement("span",null,q.label),d.default.createElement("small",null,f.count),d.default.createElement("b",null,f.cost>0?ge(f.cost,H):Me(f.totalTokens)))}))),L&&e.byModel.length>0&&d.default.createElement("div",{className:"vf-cost-models-strip"},e.byModel.map(f=>d.default.createElement("div",{className:"vf-cost-model-pill",key:f.key,title:f.key},d.default.createElement("span",{className:"vf-cost-model-pill-name"},d.default.createElement("b",null,f.model),f.provider&&d.default.createElement("small",null,f.provider)),d.default.createElement("span",{className:"vf-cost-model-pill-val"},Me(f.totalTokens)," \xB7"," ",d.default.createElement("strong",null,f.priced?ge(f.cost,H):"\u672A\u5B9A\u4EF7")))))),n==="tree"?d.default.createElement("div",{ref:T,className:"vf-cost-canvas",onPointerDown:j,onPointerMove:Q,onPointerUp:()=>{m.current=null},onPointerCancel:()=>{m.current=null},onWheel:Z},d.default.createElement("div",{className:"vf-cost-stage",style:{width:_.width,height:_.height,transform:`translate(${h.x}px, ${h.y}px) scale(${h.scale})`}},d.default.createElement("svg",{className:"vf-cost-edges",width:_.width,height:_.height,"aria-hidden":"true"},_.edges.map(f=>{let q=!!U&&S.has(f.sourceId)&&S.has(f.targetId),$=!!U&&!q;return d.default.createElement("path",{key:f.id,d:f.path,className:`vf-cost-edge tone-${f.tone}${q?" is-hot":""}${$?" is-dim":""}`})})),_.cards.map(({node:f,x:q,y:$,w:de,h:me})=>{let ce=Fe[f.role]??Fe.subagent,ve=le&&f.priced,ye=ve?f.costShare:f.tokenShare,se=ve?D:re,Ke=Math.min(100,Math.max(ye>0?5:0,ye/se*100)),Ee=v===f.id,ua=!!U&&!S.has(f.id),Te=f.byModel[0]?.model,$e=to(f.durationMs),Da=$e!=="\u2014"&&f.calls>0?`${$e} \xB7 ${f.calls} \u6B65`:$e!=="\u2014"?$e:f.calls>0?`${f.calls} \u6B65`:"\u2014";return d.default.createElement("button",{key:f.id,type:"button",className:`vf-cost-card tone-${ce.tone}${f.isRoot?" is-root":""}${Ee?" is-selected":""}${ua?" is-dim":""}`,style:{left:q,top:$,width:de,height:me},onClick:()=>C(Va=>Va===f.id?null:f.id),onMouseEnter:()=>c(f.id),onMouseLeave:()=>c(null),title:`${f.title}${f.subtitle?`
${f.subtitle}`:""}${Te?`
\u6A21\u578B: ${Te}`:""}`},d.default.createElement("div",{className:"vf-cost-card-head"},d.default.createElement("span",{className:`vf-cost-card-badge tone-${ce.tone}`},f.badge),d.default.createElement("i",{className:`vf-cost-status-dot s-${f.live?"running":f.status}`,"aria-hidden":"true"}),d.default.createElement("span",{className:"vf-cost-card-title"},f.title),f.isRoot&&d.default.createElement("span",{className:"vf-cost-card-tag"},"\u4E3B\u5BF9\u8BDD"),!f.isRoot&&f.live&&d.default.createElement("span",{className:"vf-cost-card-tag is-live"},"\u8FD0\u884C\u4E2D")),d.default.createElement("div",{className:"vf-cost-card-metric"},d.default.createElement("strong",null,Me(f.totalTokens)),f.priced?d.default.createElement(d.default.Fragment,null,d.default.createElement("span",{className:"vf-cost-dot-sep"},"\xB7"),d.default.createElement("span",{className:"vf-cost-card-money"},ge(f.cost,H))):f.totalTokens>0?d.default.createElement(d.default.Fragment,null,d.default.createElement("span",{className:"vf-cost-dot-sep"},"\xB7"),d.default.createElement("span",{className:"vf-cost-card-unpriced"},"\u672A\u5B9A\u4EF7")):null),d.default.createElement("div",{className:"vf-cost-card-bar","aria-hidden":"true"},d.default.createElement("span",{className:`tone-${ce.tone}${!ve&&le?" is-muted-bar":""}`,style:{width:`${Ke}%`}})),d.default.createElement("div",{className:"vf-cost-card-foot"},d.default.createElement("span",null,Da),ye>0&&d.default.createElement("span",{className:`vf-cost-card-share tone-${ce.tone}${!ve&&le?" is-token-share":""}`,title:ve?"\u5360\u9879\u76EE\u603B\u82B1\u8D39\u6BD4\u4F8B":"\u5360\u9879\u76EE\u603B Token \u6BD4\u4F8B"},za(ye),!ve&&le?" tok":"")))})),d.default.createElement("div",{className:"vf-map-hint"},"\u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5361\u7247\u67E5\u770B\u660E\u7EC6"),d.default.createElement("div",{className:"vf-zoom","aria-label":"\u753B\u5E03\u7F29\u653E\u63A7\u5236"},d.default.createElement("button",{type:"button","aria-label":"\u7F29\u5C0F",onClick:()=>W(.86)},d.default.createElement(La,{size:13})),d.default.createElement("span",null,Math.round(h.scale*100),"%"),d.default.createElement("button",{type:"button","aria-label":"\u653E\u5927",onClick:()=>W(1.16)},d.default.createElement(ya,{size:13})),d.default.createElement("button",{type:"button","aria-label":"\u9002\u914D\u89C6\u56FE",onClick:()=>N("all"),title:"\u5168\u5C40\u9002\u914D"},d.default.createElement(ba,{size:13})),d.default.createElement("button",{type:"button","aria-label":"\u91CD\u7F6E\u89C6\u56FE",onClick:()=>N("comfortable"),title:"\u5C45\u4E2D\u590D\u539F"},d.default.createElement(ma,{size:13})))):d.default.createElement("div",{className:"vf-cost-list-wrap"},d.default.createElement("div",{className:"vf-cost-list-controls"},d.default.createElement("div",{className:"vf-cost-filter-pills"},[{id:"all",label:`\u5168\u90E8 (${B.length})`},...e.byRole.map(f=>({id:f.role,label:`${(Fe[f.role]??Fe.subagent).label} (${f.count})`}))].map(f=>d.default.createElement("button",{key:f.id,type:"button",className:u===f.id?"is-active":"",onClick:()=>l(f.id)},f.label))),d.default.createElement("select",{className:"vf-filter","aria-label":"\u6392\u5E8F\u65B9\u5F0F",value:x,onChange:f=>b(f.target.value)},d.default.createElement("option",{value:"cost"},"\u6309\u82B1\u8D39\u964D\u5E8F"),d.default.createElement("option",{value:"tokens"},"\u6309 Token \u964D\u5E8F"),d.default.createElement("option",{value:"calls"},"\u6309\u8C03\u7528\u6B21\u6570"),d.default.createElement("option",{value:"order"},"\u6309\u5C42\u7EA7\u987A\u5E8F"))),d.default.createElement("div",{className:"vf-cost-list"},E.map(f=>{let q=Fe[f.role]??Fe.subagent,$=le&&f.priced,de=$?f.costShare:f.tokenShare,me=$?D:re,ce=Math.min(100,Math.max(de>0?3:0,de/me*100)),ve=v===f.id;return d.default.createElement("button",{key:f.id,type:"button",className:`vf-cost-list-row${ve?" is-selected":""}`,onClick:()=>C(ye=>ye===f.id?null:f.id)},d.default.createElement("span",{className:`vf-cost-card-badge tone-${q.tone}`},f.badge),d.default.createElement("div",{className:"vf-cost-list-main"},d.default.createElement("div",{className:"vf-cost-list-title"},d.default.createElement("strong",null,f.title),f.byModel[0]&&d.default.createElement("small",{className:"vf-cost-model-tag"},f.byModel[0].model)),f.subtitle&&d.default.createElement("div",{className:"vf-cost-list-sub"},f.subtitle),d.default.createElement("div",{className:"vf-cost-list-bar-row"},d.default.createElement("span",{className:"vf-cost-list-bar"},d.default.createElement("i",{className:`tone-${q.tone}`,style:{width:`${ce}%`}})),d.default.createElement("small",null,to(f.durationMs)," \xB7 ",f.calls," \u6B65 \xB7 \u7F13\u5B58"," ",za(f.cacheHitRate)))),d.default.createElement("div",{className:"vf-cost-list-nums"},d.default.createElement("strong",{className:f.priced?"is-money":"is-unpriced"},f.priced?ge(f.cost,H):"\u672A\u5B9A\u4EF7"),d.default.createElement("span",null,Me(f.totalTokens)," \xB7 ",za(de))))}))),X&&d.default.createElement(Yr,{node:X,report:e,onClose:()=>C(null)}))}var P=he(require("react"),1);function Qr(e){let a=Date.parse(e);return Number.isNaN(a)?"--:--":new Date(a).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1})}function _o(e){let a=Date.parse(e);return Number.isNaN(a)?"\u2014":new Date(a).toLocaleString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Rr(e){let a=Date.parse(e);return Number.isNaN(a)?"":new Date(a).toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"})}function Go(e){if(e==null||!Number.isFinite(e)||e<0)return"\u2014";let a=Math.floor(e/1e3),o=Math.floor(a/3600),r=Math.floor(a%3600/60),n=a%60;return o>0?`${o}h ${r}m`:r>0?`${r}m ${n}s`:`${n}s`}function zt(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}K`:String(Math.round(e))}var jo={running:"\u8FDB\u884C\u4E2D",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u5F02\u5E38\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",done:"\u5DF2\u5B8C\u6210",cancelled:"\u5DF2\u7EC8\u6B62",idle:"\u672A\u6784\u5EFA",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u73AF\u5883\u963B\u585E",failed:"\u6784\u5EFA\u5931\u8D25"};function Xo({report:e,loading:a,error:o,onRefresh:r,onJumpFinding:n,onJumpIntent:s}){let[u,l]=(0,P.useState)("important"),[x,b]=(0,P.useState)(!1),[v,C]=(0,P.useState)(null),M=(0,P.useMemo)(()=>{if(!e?.items)return[];let i=e.items.filter(p=>u==="important"?p.important:u==="errors"?p.severity==="error"||p.kind.includes("pause")||p.kind==="recovered_stale_owner":u==="findings"?p.category==="finding"||p.category==="review":u==="env_budget"?p.category==="environment"||p.category==="budget":!0);return x?[...i].reverse():i},[e,u,x]),c=e?.createdAt?Date.parse(e.createdAt):e?.items[0]?Date.parse(e.items[0].at):NaN;if(a&&!e)return P.default.createElement("div",{className:"vf-empty",role:"status"},P.default.createElement(ue,{className:"vf-spin",size:24}),P.default.createElement("p",null,"\u6B63\u5728\u751F\u6210\u4EFB\u52A1\u8FD0\u884C\u65F6\u95F4\u7EBF\u2026"));if(o&&!e)return P.default.createElement("div",{className:"vf-alert",role:"alert"},P.default.createElement(Xe,{size:15}),P.default.createElement("span",null,P.default.createElement("b",null,"\u65E0\u6CD5\u52A0\u8F7D\u65F6\u95F4\u7EBF"),o),P.default.createElement("button",{onClick:r},"\u91CD\u8BD5"));if(!e)return P.default.createElement("div",{className:"vf-empty"},P.default.createElement(He,{size:28}),P.default.createElement("strong",null,"\u6682\u65E0\u65F6\u95F4\u7EBF\u6570\u636E"),P.default.createElement("p",null,"\u9009\u4E2D\u4E00\u4E2A\u4EFB\u52A1\u540E\uFF0C\u53EF\u5728\u6B64\u6309\u65F6\u95F4\u987A\u5E8F\u56DE\u6EAF\u5B83\u7684\u5B8C\u6574\u8FD0\u884C\u5386\u7A0B\u3002"));let L="";return P.default.createElement("div",{className:"vf-timeline"},P.default.createElement("div",{className:"vf-tl-summary"},P.default.createElement("div",{className:"vf-tl-stat"},P.default.createElement("span",null,"\u603B\u5386\u65F6"),P.default.createElement("strong",null,Go(e.durationMs))),P.default.createElement("div",{className:"vf-tl-stat"},P.default.createElement("span",null,"\u5173\u952E\u91CC\u7A0B\u7891"),P.default.createElement("strong",null,e.summary.importantCount,P.default.createElement("small",null,"\u5171 ",e.summary.totalItems," \u9879"))),P.default.createElement("div",{className:`vf-tl-stat${e.summary.errorCount>0?" is-danger":""}`},P.default.createElement("span",null,"\u5F02\u5E38 / \u6682\u505C"),P.default.createElement("strong",null,e.summary.errorCount," / ",e.summary.pauseCount)),P.default.createElement("div",{className:"vf-tl-stat"},P.default.createElement("span",null,"\u7D2F\u8BA1\u8D39\u7528"),P.default.createElement("strong",null,e.summary.totalCost!=null&&e.summary.totalCost>0?ge(e.summary.totalCost,e.symbol):`${zt(e.summary.totalTokens)} tok`))),P.default.createElement("div",{className:"vf-tl-toolbar"},P.default.createElement("div",{className:"vf-tl-filters",role:"group","aria-label":"\u65F6\u95F4\u7EBF\u7B5B\u9009"},[{id:"important",label:`\u5173\u952E\u8109\u7EDC (${e.summary.importantCount})`},{id:"all",label:`\u5168\u90E8 (${e.summary.totalItems})`},{id:"errors",label:`\u5F02\u5E38\u4E0E\u6682\u505C (${e.summary.errorCount+e.summary.pauseCount})`},{id:"findings",label:"\u53D1\u73B0\u4E0E\u5BA1\u6838"},{id:"env_budget",label:"\u73AF\u5883\u4E0E\u9884\u7B97"}].map(i=>P.default.createElement("button",{key:i.id,type:"button",className:u===i.id?"is-active":"",onClick:()=>l(i.id)},i.label))),P.default.createElement("div",{className:"vf-tl-controls"},P.default.createElement("button",{type:"button",className:"vf-tl-ctrl-btn",title:x?"\u5F53\u524D\u4E3A\u5012\u5E8F\uFF0C\u70B9\u51FB\u5207\u6362\u4E3A\u6B63\u5E8F":"\u5F53\u524D\u4E3A\u6B63\u5E8F\uFF0C\u70B9\u51FB\u5207\u6362\u4E3A\u5012\u5E8F",onClick:()=>b(i=>!i)},P.default.createElement(Za,{size:12}),x?"\u6700\u65B0\u5728\u524D":"\u6309\u65F6\u95F4\u6B63\u5E8F"),P.default.createElement("button",{type:"button",className:"vf-tl-ctrl-btn","aria-label":"\u5237\u65B0\u65F6\u95F4\u7EBF",onClick:r},P.default.createElement(Ne,{size:12,className:a?"vf-spin":""})))),o&&P.default.createElement("div",{className:"vf-alert",role:"alert"},P.default.createElement(Xe,{size:14}),P.default.createElement("span",null,P.default.createElement("b",null,"\u5237\u65B0\u65F6\u95F4\u7EBF\u5931\u8D25"),o)),M.length?P.default.createElement("ol",{className:"vf-tl-list","aria-label":"\u4EFB\u52A1\u8FD0\u884C\u65F6\u95F4\u7EBF"},M.map(i=>{let p=Rr(i.at),k=p&&p!==L;p&&(L=p);let T=v===i.id,h=Date.parse(i.at),z=!Number.isNaN(c)&&!Number.isNaN(h)?Math.max(0,h-c):null;return P.default.createElement(P.default.Fragment,{key:i.id},k&&P.default.createElement("li",{className:"vf-tl-day-divider","aria-hidden":"true"},P.default.createElement("span",null,p)),P.default.createElement("li",{className:`vf-tl-item sev-${i.severity}${T?" is-expanded":""}`},P.default.createElement("button",{type:"button",className:"vf-tl-row","aria-expanded":T,onClick:()=>C(m=>m===i.id?null:i.id)},P.default.createElement("time",{className:"vf-tl-clock",dateTime:i.at,title:_o(i.at)},Qr(i.at)),P.default.createElement("span",{className:"vf-tl-rail","aria-hidden":"true"},P.default.createElement("i",{className:`vf-tl-dot sev-${i.severity}`})),P.default.createElement("span",{className:"vf-tl-main"},P.default.createElement("span",{className:"vf-tl-title-row"},P.default.createElement("strong",null,i.title),P.default.createElement("span",{className:"vf-tl-chips"},i.error&&P.default.createElement("span",{className:"vf-tl-chip is-error"},P.default.createElement(ia,{size:10})," \u5F02\u5E38"),i.cost.cumulativeCost!=null?P.default.createElement("span",{className:"vf-tl-chip is-cost",title:"\u7D2F\u8BA1\u8D39\u7528\u4E0E\u672C\u9636\u6BB5\u589E\u91CF"},P.default.createElement(qe,{size:10}),ge(i.cost.cumulativeCost,i.cost.symbol),i.cost.deltaCost!=null&&i.cost.deltaCost>1e-4?` (+${ge(i.cost.deltaCost,i.cost.symbol)})`:""):i.cost.deltaTokens>0?P.default.createElement("span",{className:"vf-tl-chip is-tokens"},"+",zt(i.cost.deltaTokens)," tok"):null)),i.summary&&P.default.createElement("span",{className:"vf-tl-summary-text"},i.summary)),P.default.createElement("span",{className:"vf-tl-chevron"},T?P.default.createElement(Je,{size:13}):P.default.createElement(Ge,{size:13}))),T&&P.default.createElement("div",{className:"vf-tl-detail"},P.default.createElement("div",{className:"vf-tl-detail-meta"},P.default.createElement("span",null,P.default.createElement(He,{size:11})," ",_o(i.at)),z!==null&&P.default.createElement("span",null,"\u8DDD\u542F\u52A8 +",Go(z)),P.default.createElement("span",null,"\u4E8B\u4EF6 #",i.seq)),i.error&&P.default.createElement("div",{className:"vf-tl-error-box",role:"alert"},P.default.createElement("b",null,"\u9519\u8BEF\u4E0E\u963B\u585E\u8BE6\u60C5"),P.default.createElement("pre",null,i.error)),P.default.createElement("div",{className:"vf-tl-snapshot-grid"},P.default.createElement("div",null,P.default.createElement("span",null,"\u5F53\u65F6\u4EFB\u52A1\u72B6\u6001"),P.default.createElement("b",null,jo[i.snapshot.status]??i.snapshot.status)),P.default.createElement("div",null,P.default.createElement("span",null,"\u73AF\u5883\u72B6\u6001"),P.default.createElement("b",null,jo[i.snapshot.envStatus]??i.snapshot.envStatus)),P.default.createElement("div",null,P.default.createElement("span",null,"\u610F\u56FE\u8FDB\u5EA6"),P.default.createElement("b",null,i.snapshot.intentsDone," / ",i.snapshot.intentsTotal," \u5B8C\u6210",i.snapshot.intentsRunning>0?` (${i.snapshot.intentsRunning} \u8FDB\u884C\u4E2D)`:"")),P.default.createElement("div",null,P.default.createElement("span",null,"\u6F0F\u6D1E\u53D1\u73B0"),P.default.createElement("b",null,i.snapshot.findingsTotal," \u6761\uFF08",i.snapshot.verifiedTotal," \u5DF2\u590D\u6838\uFF09")),P.default.createElement("div",null,P.default.createElement("span",null,"\u5DE5\u5177 / \u6A21\u578B\u8C03\u7528"),P.default.createElement("b",null,P.default.createElement(Ye,{size:10})," ",i.snapshot.toolCalls," \u6B21 / ",i.snapshot.modelCalls," \u6B21")),P.default.createElement("div",null,P.default.createElement("span",null,"\u8D39\u7528\u53D8\u5316"),P.default.createElement("b",null,i.cost.cumulativeCost!=null?`${ge(i.cost.cumulativeCost,i.cost.symbol)}\uFF08\u672C\u6BB5 +${ge(i.cost.deltaCost??0,i.cost.symbol)}\uFF09`:`\u7D2F\u8BA1 ${zt(i.cost.cumulativeTokens)} tok\uFF08\u672C\u6BB5 +${zt(i.cost.deltaTokens)}\uFF09`))),P.default.createElement("div",{className:"vf-tl-detail-actions"},i.refs?.findingId&&n&&P.default.createElement("button",{type:"button",className:"vf-text-button",onClick:()=>n(i.refs.findingId)},P.default.createElement(Pe,{size:12})," \u67E5\u770B\u5BF9\u5E94\u6F0F\u6D1E\u53D1\u73B0 ",P.default.createElement(_e,{size:12})),i.refs?.intentId&&s&&P.default.createElement("button",{type:"button",className:"vf-text-button",onClick:()=>s(i.refs.intentId)},"\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",P.default.createElement(_e,{size:12}))),i.detail!=null&&P.default.createElement("details",{className:"vf-tl-raw"},P.default.createElement("summary",null,"\u67E5\u770B\u539F\u59CB\u4E8B\u4EF6\u6570\u636E"),P.default.createElement("pre",null,JSON.stringify(i.detail,null,2))))))})):P.default.createElement("div",{className:"vf-empty"},P.default.createElement(He,{size:26}),P.default.createElement("strong",null,"\u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u4E8B\u4EF6"),P.default.createElement("p",null,"\u5207\u6362\u5230\u300C\u5168\u90E8\u300D\u53EF\u67E5\u770B\u5305\u62EC\u610F\u56FE\u6D3E\u53D1\u3001\u7ED3\u7B97\u5728\u5185\u7684\u5B8C\u6574\u6267\u884C\u8BB0\u5F55\u3002")))}var O=he(require("react"),1);var Ht=[{value:"pending",label:"\u5F85\u4EBA\u5DE5\u590D\u6838",shortLabel:"\u5F85\u590D\u6838",description:"\u5C1A\u672A\u8FDB\u884C\u4EBA\u5DE5\u5224\u65AD",tone:"neutral"},{value:"confirmed",label:"\u4EBA\u5DE5\u786E\u8BA4",shortLabel:"\u4EBA\u5DE5\u786E\u8BA4",description:"\u5DF2\u786E\u8BA4\u7ED3\u8BBA",tone:"success"},{value:"false_positive",label:"\u8BEF\u62A5",shortLabel:"\u8BEF\u62A5",description:"\u4EBA\u5DE5\u5224\u65AD\u7ED3\u8BBA\u4E0D\u6210\u7ACB",tone:"danger"},{value:"duplicate",label:"\u91CD\u590D",shortLabel:"\u91CD\u590D",description:"\u4E0E\u5DF2\u6709\u8BB0\u5F55\u91CD\u590D",tone:"muted"},{value:"insufficient_evidence",label:"\u8BC1\u636E\u4E0D\u8DB3",shortLabel:"\u8BC1\u636E\u4E0D\u8DB3",description:"\u5F53\u524D\u6750\u6599\u4E0D\u8DB3\u4EE5\u5224\u65AD",tone:"warning"},{value:"fixed",label:"\u5DF2\u4FEE\u590D",shortLabel:"\u5DF2\u4FEE\u590D",description:"\u95EE\u9898\u5DF2\u7ECF\u4FEE\u590D",tone:"indigo"},{value:"submitted",label:"\u5DF2\u63D0\u4EA4",shortLabel:"\u5DF2\u63D0\u4EA4",description:"\u5DF2\u63D0\u4EA4\u7ED9\u7EF4\u62A4\u8005",tone:"info"}],Ha=Object.fromEntries(Ht.map(e=>[e.value,e])),oo={confirmed:0,submitted:1,fixed:2,pending:3,insufficient_evidence:4,duplicate:5,false_positive:6};function Re(e){return e.humanReview?e.humanReview:e.humanVerified?{status:"confirmed",note:"",reviewedAt:e.humanVerifiedAt??null,history:e.humanVerifiedAt?[{at:e.humanVerifiedAt,fromStatus:"pending",toStatus:"confirmed",note:""}]:[]}:{status:"pending",note:"",reviewedAt:null,history:[]}}function Ko({status:e,size:a=12}){switch(e){case"confirmed":return O.default.createElement(Ae,{size:a});case"false_positive":return O.default.createElement(ze,{size:a});case"duplicate":return O.default.createElement(Qa,{size:a});case"insufficient_evidence":return O.default.createElement(at,{size:a});case"fixed":return O.default.createElement(vt,{size:a});case"submitted":return O.default.createElement(ut,{size:a});default:return O.default.createElement(He,{size:a})}}function ro({review:e}){let a=Ha[e.status]??Ha.pending,o=e.reviewedAt&&!Number.isNaN(Date.parse(e.reviewedAt))?new Date(e.reviewedAt).toLocaleString("zh-CN"):null;return O.default.createElement("span",{className:`vf-hr-badge is-${e.status}`,title:o?`${a.label} \xB7 \u5BA1\u6838\u65F6\u95F4\uFF1A${o}`:`${a.label} \xB7 ${a.description}`},O.default.createElement(Ko,{status:e.status,size:11}),a.label)}function Zo({findings:e}){if(!e.length)return null;let a={pending:0,confirmed:0,false_positive:0,duplicate:0,insufficient_evidence:0,fixed:0,submitted:0};for(let u of e){let l=Re(u).status;a[l]=(a[l]??0)+1}let o=e.length-a.pending,r=a.confirmed+a.fixed+a.submitted,n=o>0?`${(a.false_positive/o*100).toFixed(1)}%`:"\u2014",s=o>0?`${(r/o*100).toFixed(1)}%`:"\u2014";return O.default.createElement("div",{className:"vf-hr-stats","aria-label":"\u4EBA\u5DE5\u5BA1\u6838\u7EDF\u8BA1"},O.default.createElement("div",{className:"vf-hr-stat"},O.default.createElement("span",null,"\u5DF2\u4EBA\u5DE5\u590D\u6838"),O.default.createElement("strong",null,o," / ",e.length)),O.default.createElement("div",{className:"vf-hr-stat is-success"},O.default.createElement("span",null,"\u6709\u6548\u786E\u8BA4"),O.default.createElement("strong",null,r,O.default.createElement("small",null,s))),O.default.createElement("div",{className:"vf-hr-stat is-danger"},O.default.createElement("span",null,"\u8BEF\u62A5\u7387"),O.default.createElement("strong",null,n,O.default.createElement("small",null,a.false_positive," \u6761\u8BEF\u62A5"))),O.default.createElement("div",{className:"vf-hr-stat is-info"},O.default.createElement("span",null,"\u5DF2\u63D0\u4EA4 / \u5DF2\u4FEE\u590D"),O.default.createElement("strong",null,a.submitted," / ",a.fixed)))}function so({finding:e,readOnly:a=!1,saving:o=!1,onSave:r}){let n=Re(e),[s,u]=(0,O.useState)(n.status),[l,x]=(0,O.useState)(n.note),[b,v]=(0,O.useState)(!1);(0,O.useEffect)(()=>{u(n.status),x(n.note)},[e.id,n.status,n.note,n.reviewedAt]);let C=s!==n.status||l.trim()!==n.note.trim(),M=Ha[s]??Ha.pending,c=async()=>{a||o||!C||await r({status:s,note:l.trim()})};return O.default.createElement("section",{className:"vf-hr-editor","aria-label":"\u4EBA\u5DE5\u5BA1\u6838\u7BA1\u7406"},O.default.createElement("div",{className:"vf-hr-top-bar"},O.default.createElement("div",{className:"vf-hr-select-group"},O.default.createElement("label",{className:"vf-hr-field-label",htmlFor:`hr-status-${e.id}`},"\u5BA1\u6838\u72B6\u6001"),O.default.createElement("div",{className:`vf-hr-select-wrap is-${s}`},O.default.createElement("span",{className:"vf-hr-select-icon","aria-hidden":"true"},O.default.createElement(Ko,{status:s,size:13})),O.default.createElement("select",{id:`hr-status-${e.id}`,className:"vf-hr-select",disabled:a||o,value:s,onChange:L=>u(L.target.value)},Ht.map(L=>O.default.createElement("option",{key:L.value,value:L.value},L.label,"\uFF08",L.description,"\uFF09")))),O.default.createElement("span",{className:"vf-hr-status-desc"},M.description)),n.reviewedAt&&O.default.createElement("time",{className:"vf-hr-reviewed-at",dateTime:n.reviewedAt},"\u4E0A\u6B21\u5BA1\u6838\uFF1A",new Date(n.reviewedAt).toLocaleString("zh-CN"))),a&&O.default.createElement("p",{className:"vf-hr-readonly-note"},O.default.createElement(je,{size:12})," \u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F\uFF0C\u4E0D\u53EF\u4FEE\u6539\u4EBA\u5DE5\u5BA1\u6838\u72B6\u6001\u4E0E\u5907\u6CE8\u3002"),O.default.createElement("div",{className:"vf-hr-note-field"},O.default.createElement("label",{className:"vf-hr-field-label",htmlFor:`hr-note-${e.id}`},O.default.createElement(la,{size:12})," \u4EBA\u5DE5\u5907\u6CE8"),O.default.createElement("textarea",{id:`hr-note-${e.id}`,rows:3,disabled:a||o,placeholder:"\u8BB0\u5F55\u590D\u73B0\u7ED3\u679C\u3001\u8BEF\u62A5\u7406\u7531\u3001\u5173\u8054\u91CD\u590D\u7F16\u53F7\u3001Issue/CVE \u63D0\u4EA4\u5355\u53F7\u6216\u4FEE\u590D commit\u2026\uFF08Ctrl+Enter \u5FEB\u6377\u4FDD\u5B58\uFF09",value:l,onChange:L=>x(L.target.value),onKeyDown:L=>{(L.ctrlKey||L.metaKey)&&L.key==="Enter"&&C&&!a&&!o&&(L.preventDefault(),c())}})),O.default.createElement("div",{className:"vf-hr-editor-footer"},O.default.createElement("button",{type:"button",className:"vf-text-button",onClick:()=>v(L=>!L)},O.default.createElement(st,{size:12}),"\u4FEE\u6539\u5386\u53F2 (",n.history.length,")"),!a&&O.default.createElement("div",{className:"vf-hr-editor-actions"},C&&O.default.createElement("button",{type:"button",className:"vf-hr-cancel-btn",disabled:o,onClick:()=>{u(n.status),x(n.note)}},"\u8FD8\u539F"),O.default.createElement("button",{type:"button",className:"vf-hr-save-btn",disabled:o||!C,onClick:()=>void c()},o?O.default.createElement(ue,{size:12,className:"vf-spin"}):O.default.createElement(Ae,{size:12}),o?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BA1\u6838"))),b&&O.default.createElement("div",{className:"vf-hr-history"},n.history.length?[...n.history].reverse().map((L,i)=>O.default.createElement("div",{className:"vf-hr-history-item",key:`${L.at}-${i}`},O.default.createElement("div",{className:"vf-hr-history-top"},O.default.createElement("span",null,O.default.createElement("b",null,Ha[L.fromStatus]?.label??L.fromStatus)," \u2192 ",O.default.createElement("b",null,Ha[L.toStatus]?.label??L.toStatus)),O.default.createElement("time",null,new Date(L.at).toLocaleString("zh-CN"))),L.note&&O.default.createElement("p",null,L.note))):O.default.createElement("p",{className:"vf-muted"},"\u6682\u65E0\u4EBA\u5DE5\u5BA1\u6838\u4FEE\u6539\u8BB0\u5F55\u3002")))}function no(e){let a=`task:${e.taskId}`,o=[{id:a,kind:"goal",title:e.title||e.goal,status:e.status,raw:null,x:0,y:0},...e.intents.map(i=>({id:i.id,kind:"intent",title:i.summary,status:i.status,raw:i,x:0,y:0})),...e.facts.map(i=>({id:i.id,kind:"fact",title:i.summary,status:i.confidence||"observed",raw:i,x:0,y:0})),...e.findings.map(i=>({id:i.id,kind:"finding",title:i.title,status:i.status,raw:i,x:0,y:0}))],r=new Set(o.map(i=>i.id)),n=[],s=(i,p,k)=>{i!==p&&r.has(i)&&r.has(p)&&!n.some(T=>T.source===i&&T.target===p)&&n.push({source:i,target:p,label:k})};for(let i of e.intents){i.parentIds?.length||s(a,i.id,"\u89C4\u5212");for(let p of i.parentIds??[])s(p,i.id,"\u6D3E\u751F")}for(let i of e.facts)i.intentId&&s(i.intentId,i.id,"\u4EA7\u51FA");for(let i of e.findings)i.intentId&&s(i.intentId,i.id,"\u53D1\u73B0");let u=new Set(e.facts.map(i=>i.id));for(let i of e.findings)for(let p of i.factIds??[])u.has(p)&&s(p,i.id,"\u652F\u6491");for(let i of e.edges??[])s(i.src??i.source??"",i.dst??i.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[i.rel??""]??i.rel??"\u5173\u8054");let l=new Map,x=(i,p)=>{if(l.has(i))return l.get(i);if(p.has(i))return 0;let k=new Set(p).add(i),T=n.filter(z=>z.target===i&&!k.has(z.source)),h=T.length?Math.max(...T.map(z=>x(z.source,k)))+1:0;return l.set(i,h),h};o.forEach(i=>x(i.id,new Set));let b=Math.max(0,...l.values());o.filter(i=>i.kind==="finding"&&!n.some(p=>p.source===i.id||p.target===i.id)).forEach(i=>l.set(i.id,b+1));let v=new Map;o.forEach(i=>{let p=l.get(i.id)??0;v.set(p,[...v.get(p)??[],i])});let M=140+(Math.max(1,...[...v.values()].map(i=>i.length))-1)*120,c=new Map(o.map(i=>[i.id,i])),L=i=>{let p=n.filter(k=>k.target===i.id).map(k=>c.get(k.source));return p.length?p.reduce((k,T)=>k+T.y+92/2,0)/p.length:M/2};return[...v].sort(([i],[p])=>i-p).forEach(([i,p])=>{p.sort((k,T)=>L(k)-L(T)),p.forEach((k,T)=>{k.x=24+i*232,k.y=(M-(92+(p.length-1)*120))/2+T*120})}),{nodes:o,edges:n,width:216+Math.max(0,...v.keys())*232,height:M}}function Jo(e,a){let o=new Set,r=(n,s)=>{let u=new Set([n]),l=[n];for(;l.length;){let x=l.shift();for(let b of a){if(b[s]!==x)continue;let v=b[s==="source"?"target":"source"];u.has(v)||(u.add(v),o.add(v),l.push(v))}}};return e&&(o.add(e),r(e,"source"),r(e,"target")),o}var fe=he(require("react"),1);var Ce=he(require("react"),1);var Yo=require("react"),Qo="vulfinder:consolePlacement";function bt(e){return e==="both"||e==="center"||e==="sidebar"}function es(e){return bt(e)?e:"both"}function io(e){return{center:e==="both"||e==="center",sidebar:e==="both"||e==="sidebar"}}function as(){try{if(typeof window<"u"&&window.localStorage){let e=window.localStorage.getItem(Qo);if(bt(e))return e}}catch{}return"both"}function ts(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Qo,e)}catch{}}var Ta=as(),lo=new Set,ht=null,be={getSnapshot(){return Ta},subscribe(e){return lo.add(e),()=>{lo.delete(e)}},set(e){let a=es(e);if(ts(a),a!==Ta){Ta=a;for(let o of[...lo])o()}return Ta},syncFromServer(){return typeof fetch!="function"?Promise.resolve(Ta):ht||(ht=fetch("/vulfinder/api/settings",{cache:"no-store"}).then(e=>e.ok?e.json():null).then(e=>e&&bt(e.consolePlacement)?be.set(e.consolePlacement):Ta).catch(()=>Ta).finally(()=>{ht=null}),ht)}};function qt(){return(0,Yo.useSyncExternalStore)(be.subscribe,be.getSnapshot,be.getSnapshot)}var Ot=[{value:"both",title:"\u540C\u65F6\u663E\u793A\uFF08\u4E2D\u95F4\u5BF9\u8BDD\u533A + \u53F3\u4FA7\u8FB9\u680F\uFF09",desc:"\u5728\u5BF9\u8BDD\u533A\u4E0A\u65B9\u6807\u7B7E\u680F\uFF08\u5BF9\u8BDD / \u8F68\u8FF9 / \u6F0F\u6D1E\u63A7\u5236\u53F0\uFF09\u4E0E\u53F3\u4FA7\u8FB9\u680F\u540C\u65F6\u4FDD\u7559\u5165\u53E3\uFF0C\u968F\u65F6\u6309\u9700\u5207\u6362\u3002"},{value:"center",title:"\u4EC5\u4E2D\u95F4\u5BF9\u8BDD\u533A\uFF08\u4E0A\u65B9\u6807\u7B7E\u5207\u6362\uFF09",desc:"\u4EC5\u5728\u4E2D\u95F4\u5BF9\u8BDD\u533A\u4E0A\u65B9\u6807\u7B7E\u680F\u663E\u793A\u300C\u6F0F\u6D1E\u63A7\u5236\u53F0\u300D\uFF0C\u9690\u85CF\u53F3\u4FA7\u8FB9\u680F\u5165\u53E3\u4EE5\u91CA\u653E\u4FA7\u680F\u5BBD\u5EA6\u3002"},{value:"sidebar",title:"\u4EC5\u53F3\u4FA7\u8FB9\u680F",desc:"\u4EC5\u4FDD\u7559\u539F\u6709\u7684\u53F3\u4FA7\u8FB9\u680F\u300C\u6F0F\u6D1E\u63A7\u5236\u53F0\u300D\u65B9\u6848\uFF0C\u4E0D\u5728\u4E2D\u95F4\u5BF9\u8BDD\u533A\u4E0A\u65B9\u663E\u793A\u6807\u7B7E\u3002"}];function Ro({source:e,onSaved:a}){let o=qt(),[r,n]=(0,Ce.useState)(!1),[s,u]=(0,Ce.useState)(""),[l,x]=(0,Ce.useState)("");(0,Ce.useEffect)(()=>{let v=!1;return e.settings().then(C=>{!v&&bt(C.consolePlacement)&&be.set(C.consolePlacement)}).catch(()=>{}),()=>{v=!0}},[e]);let b=async v=>{if(r||v===o)return;let C=o;n(!0),x(""),u(""),be.set(v);try{let M=await e.configurePlacement(v);be.set(M.consolePlacement);let c=Ot.find(L=>L.value===M.consolePlacement)?.title??M.consolePlacement;u(`\u5DF2\u5207\u6362\u4E3A\u300C${c}\u300D\uFF0C\u5F53\u524D\u754C\u9762\u5DF2\u5373\u65F6\u751F\u6548\u3002`),a?.()}catch(M){be.set(C),x(M.message||"\u4FDD\u5B58\u663E\u793A\u4F4D\u7F6E\u5931\u8D25")}finally{n(!1)}};return Ce.default.createElement("div",{className:"vf-settings-form"},Ce.default.createElement("div",{className:"vf-settings-section-head"},Ce.default.createElement("h3",null,"\u63A7\u5236\u53F0\u663E\u793A\u4F4D\u7F6E")),Ce.default.createElement("p",{className:"vf-settings-hint"},"\u9009\u62E9\u300C\u6F0F\u6D1E\u63A7\u5236\u53F0\u300D\u5728 DeepSeek Harness \u4E2D\u7684\u6302\u8F7D\u4F4D\u7F6E\u3002\u5207\u6362\u540E\u65E0\u9700\u91CD\u542F\u5BA2\u6237\u7AEF\u5373\u53EF\u7ACB\u5373\u751F\u6548\u3002"),Ce.default.createElement("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u63A7\u5236\u53F0\u663E\u793A\u4F4D\u7F6E"},Ot.map(v=>{let C=o===v.value;return Ce.default.createElement("button",{key:v.value,type:"button",role:"radio","aria-checked":C,disabled:r,className:`vf-settings-preset ${C?"is-active":""}`,onClick:()=>void b(v.value)},Ce.default.createElement("strong",null,v.title),Ce.default.createElement("span",null,v.desc))})),s&&Ce.default.createElement("p",{className:"vf-settings-success",role:"status"},s),l&&Ce.default.createElement("p",{className:"vf-settings-error",role:"alert"},l))}var oe=he(require("react"),1);var F=he(require("react"),1);var er="vulfinder.storage.reminderDays",ar=[0,7,30,90,180],Ma=(e,a)=>{if(a&&!e)return"\u672A\u80FD\u7EDF\u8BA1";let o=e>0?Math.min(4,Math.floor(Math.log(e)/Math.log(1024))):0,r=(e/1024**o).toLocaleString("zh-CN",{maximumFractionDigits:1});return(a?"\u81F3\u5C11 ":"")+r+" "+["B","KiB","MiB","GiB","TiB"][o]};function os({usage:e,demo:a}){let[o,r]=(0,F.useState)(()=>{if(a)return 30;try{let b=Number(localStorage.getItem(er)??30);if(ar.includes(b))return b}catch{}return 30}),[n,s]=(0,F.useState)(!1),{trash:u}=e,l=e.measuredAt-o*864e5,x=b=>{if(r(b),!a)try{localStorage.setItem(er,String(b)),s(!1)}catch{s(!0)}};return F.default.createElement("div",{className:"vf-retention"},F.default.createElement("label",null,"\u4FDD\u7559\u63D0\u9192",F.default.createElement("select",{className:"vf-settings-input",value:o,onChange:b=>x(Number(b.target.value))},ar.map(b=>F.default.createElement("option",{key:b,value:b},b?b+" \u5929":"\u5173\u95ED")))),F.default.createElement("p",{className:"vf-settings-hint"},"\u6309\u56DE\u6536\u76EE\u5F55\u7684\u6700\u540E\u4FEE\u6539\u65F6\u95F4\u6807\u8BB0\uFF0C\u5B9E\u9645\u79FB\u5165\u65F6\u95F4\u53EF\u80FD\u4E0D\u540C\u3002",a||n?"\u8BBE\u7F6E\u4EC5\u5728\u6B64\u9875\u9762\u751F\u6548\u3002":"\u504F\u597D\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u3002","\u4E0D\u4F1A\u81EA\u52A8\u6E05\u7406\u6587\u4EF6\u3002"),u.records.length>0&&F.default.createElement("details",null,F.default.createElement("summary",null,"\u67E5\u770B\u56DE\u6536\u8BB0\u5F55\uFF08",u.records.length,u.count>u.records.length?" \u6761\uFF0C\u6309\u4FEE\u6539\u65F6\u95F4\u622A\u53D6":" \u6761","\uFF09"),F.default.createElement("ul",{"aria-label":"\u56DE\u6536\u8BB0\u5F55"},u.records.map((b,v)=>F.default.createElement("li",{key:v},F.default.createElement("code",null,b.taskId),F.default.createElement("span",null,Ma(b.bytes,b.partial)),F.default.createElement("small",null,"\u4FEE\u6539\u4E8E ",new Date(b.modifiedAt).toLocaleDateString("zh-CN")),o>0&&b.modifiedAt<=l&&F.default.createElement("strong",null,"\u5DF2\u6EE1 ",o," \u5929"))))))}function tr({source:e,value:a,onSettingsUpdated:o}){let r=a.storageRoots?.length?a.storageRoots:[a.storageDir],[n,s]=(0,F.useState)(Math.max(0,r.indexOf(a.storageDir))),[u,l]=(0,F.useState)(null),[x,b]=(0,F.useState)(!1),[v,C]=(0,F.useState)(""),[M,c]=(0,F.useState)(""),[L,i]=(0,F.useState)(""),[p,k]=(0,F.useState)(""),T=(0,F.useRef)(null);(0,F.useEffect)(()=>()=>T.current?.abort(),[]),(0,F.useEffect)(()=>{n>=r.length&&s(Math.max(0,r.indexOf(a.storageDir)))},[n,r,a.storageDir]);let h=n<r.length?n:0,z=r[h]??a.storageDir;(0,F.useEffect)(()=>{c(""),l(null)},[z,a.storageDir]);let m=z===a.storageDir,w=z.includes("\\")?"\\":"/",A=x||!!v;async function B(S=h,N=z){if(T.current)return;let W=new AbortController;T.current=W,b(!0),l(null),k("");try{let j=await e.storageUsage(S,W.signal);if(j.root!==N)throw new Error("\u76EE\u5F55\u5217\u8868\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E\u3002");W.signal.aborted||l(j)}catch(j){W.signal.aborted||k(j.message)}finally{T.current=null,W.signal.aborted||b(!1)}}async function H(){if(!(!e.emptyTrash||A)){C("trash"),c(""),k(""),i("");try{let S=await e.emptyTrash(h,z);i(S.removedCount>0?`\u5DF2\u6E05\u7A7A ${S.removedCount} \u9879\u56DE\u6536\u8BB0\u5F55\uFF0C\u91CA\u653E ${Ma(S.freedBytes,!1)}\u3002`:"\u8BE5\u76EE\u5F55\u56DE\u6536\u7AD9\u4E3A\u7A7A\uFF0C\u65E0\u9700\u6E05\u7406\u3002"),await B(h,z)}catch(S){k(S.message)}finally{C("")}}}async function _(){if(!(!e.clearStorageCache||A)){C("cache"),c(""),k(""),i("");try{let S=await e.clearStorageCache(h,z);i(S.freedBytes>0?`\u5DF2\u6E05\u7406\u5DE5\u5177\u7F13\u5B58\uFF0C\u91CA\u653E ${Ma(S.freedBytes,!1)}\u3002`:"\u8BE5\u76EE\u5F55\u6682\u65E0\u5DE5\u5177\u7F13\u5B58\u6587\u4EF6\u3002"),await B(h,z)}catch(S){k(S.message)}finally{C("")}}}async function U(){if(!(!e.migrateStorageRoot||A||m)){C("migrate"),c(""),k(""),i("");try{let S=await e.migrateStorageRoot(h,z,a.storageDir,!0),N=[];if(S.migratedTasks.length>0&&N.push(`\u5DF2\u8FC1\u79FB ${S.migratedTasks.length} \u4E2A\u5386\u53F2\u4EFB\u52A1`),S.removedTrashCount>0&&N.push(`\u6E05\u7406 ${S.removedTrashCount} \u9879\u56DE\u6536\u8BB0\u5F55`),S.freedBytes>0&&N.push(`\u91CA\u653E ${Ma(S.freedBytes,!1)}`),S.unregistered&&N.push("\u5DF2\u4ECE\u5DF2\u767B\u8BB0\u76EE\u5F55\u4E2D\u79FB\u9664"),S.skippedTasks.length>0&&N.push(`\u8DF3\u8FC7 ${S.skippedTasks.length} \u4E2A\u4EFB\u52A1\uFF08${S.skippedTasks.map(W=>`${W.taskId}: ${W.reason}`).join("\uFF1B")}\uFF09`),i(N.length>0?`${N.join("\uFF0C")}\u3002`:"\u65E7\u76EE\u5F55\u5DF2\u5B8C\u6210\u68C0\u67E5\u4E0E\u6E05\u7406\u3002"),l(null),S.settings){let W=Math.max(0,S.settings.storageRoots.indexOf(S.settings.storageDir));s(W),o?.(S.settings)}}catch(S){k(S.message)}finally{C("")}}}return F.default.createElement("section",{className:"vf-storage-overview","aria-label":"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9"},F.default.createElement("h3",null,F.default.createElement(rt,{size:15,"aria-hidden":"true"}),"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9"),F.default.createElement("p",{className:"vf-settings-hint"},"\u6E05\u7406\u4EC5\u9488\u5BF9\u63D2\u4EF6\u4E13\u7528\u7F13\u5B58 .vulfinder-cache\uFF0C\u4FDD\u7559\u539F\u6709 .cache\u3002\u8BF7\u5148\u505C\u6B62\u8BE5\u76EE\u5F55\u4E0B\u7684\u4EFB\u52A1\u3002"),F.default.createElement("details",null,F.default.createElement("summary",null,"\u67E5\u770B\u4FDD\u5B58\u4F4D\u7F6E\uFF08",r.length," \u4E2A\u76EE\u5F55\uFF09"),F.default.createElement("dl",{className:"vf-settings-paths"},r.map(S=>F.default.createElement("div",{key:S},F.default.createElement("dt",null,S===a.storageDir?"\u65B0\u4EFB\u52A1\u5F53\u524D\u4F7F\u7528":"\u5176\u4ED6\u5DF2\u767B\u8BB0\u76EE\u5F55"),F.default.createElement("dd",null,F.default.createElement("code",null,S)))),F.default.createElement("div",null,F.default.createElement("dt",null,"\u5F15\u5BFC\u914D\u7F6E\u6587\u4EF6\uFF08<1 KB\uFF0C\u91CD\u542F\u65F6\u7528\u4E8E\u5B9A\u4F4D\u6839\u76EE\u5F55\uFF09"),F.default.createElement("dd",null,F.default.createElement("code",null,a.settingsFile))))),F.default.createElement("label",{className:"vf-settings-label"},"\u7BA1\u7406\u76EE\u5F55",F.default.createElement("select",{className:"vf-settings-input",disabled:A,value:h,onChange:S=>{l(null),k(""),i(""),c(""),s(Number(S.target.value))}},r.map((S,N)=>F.default.createElement("option",{key:S,value:N},S===a.storageDir?"\u5F53\u524D":"\u65E7\u76EE\u5F55"," \xB7 ",S)))),F.default.createElement("div",{className:"vf-trash-location"},F.default.createElement(Be,{size:14,"aria-hidden":"true"}),F.default.createElement("code",null,z.replace(/[\\/]+$/,""),w,".trash")),F.default.createElement("p",{className:"vf-settings-hint"},e.kind==="demo"?"\u6F14\u793A\u7EDF\u8BA1\u4F7F\u7528\u793A\u4F8B\u6570\u636E\u3002":"\u4EC5\u5728\u70B9\u51FB\u540E\u7EDF\u8BA1\u4EFB\u52A1\u3001\u56DE\u6536\u7AD9\u4E0E\u7F13\u5B58\u76EE\u5F55\u5927\u5C0F\uFF0C\u4E0D\u8BFB\u53D6\u6587\u4EF6\u6B63\u6587\u3002"),F.default.createElement("div",{className:"vf-storage-actions"},F.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:A,onClick:()=>B()},x?"\u7EDF\u8BA1\u4E2D\u2026":u?"\u91CD\u65B0\u7EDF\u8BA1":"\u7EDF\u8BA1\u5B58\u50A8\u5360\u7528"),e.emptyTrash&&F.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:A,onClick:()=>c(M==="trash"?"":"trash")},F.default.createElement(Qe,{size:13,"aria-hidden":"true"}),v==="trash"?"\u6E05\u7A7A\u4E2D\u2026":"\u6E05\u7A7A\u56DE\u6536\u7AD9"),e.clearStorageCache&&F.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:A,onClick:_},v==="cache"?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u5DE5\u5177\u7F13\u5B58"),!m&&e.migrateStorageRoot&&F.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",disabled:A,onClick:()=>c(M==="migrate"?"":"migrate")},F.default.createElement(tt,{size:13,"aria-hidden":"true"}),v==="migrate"?"\u8FC1\u79FB\u6E05\u7406\u4E2D\u2026":"\u8FC1\u79FB\u5230\u5F53\u524D\u6839\u76EE\u5F55\u5E76\u6E05\u7406")),M==="trash"&&F.default.createElement("div",{className:"vf-storage-confirm",role:"alertdialog","aria-label":"\u786E\u8BA4\u6E05\u7A7A\u56DE\u6536\u7AD9"},F.default.createElement("p",null,"\u5C06\u6C38\u4E45\u5220\u9664 ",F.default.createElement("code",null,z.replace(/[\\/]+$/,""),w,".trash")," \u4E2D\u6240\u6709\u5DF2\u5F52\u6863\u4EFB\u52A1\uFF0C\u91CA\u653E\u78C1\u76D8\u7A7A\u95F4\u4E14\u65E0\u6CD5\u6062\u590D\u3002"),F.default.createElement("div",{className:"vf-storage-confirm-actions"},F.default.createElement("button",{type:"button",className:"vf-settings-button is-danger",disabled:A,onClick:H},"\u786E\u8BA4\u6C38\u4E45\u6E05\u7A7A"),F.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:A,onClick:()=>c("")},"\u53D6\u6D88"))),M==="migrate"&&!m&&F.default.createElement("div",{className:"vf-storage-confirm",role:"alertdialog","aria-label":"\u786E\u8BA4\u8FC1\u79FB\u5E76\u6E05\u7406\u65E7\u76EE\u5F55"},F.default.createElement("p",null,"\u5C06\u628A ",F.default.createElement("code",null,z)," \u4E2D\u7684\u672A\u8FD0\u884C\u5386\u53F2\u4EFB\u52A1\u8FC1\u79FB\u5230\u5F53\u524D\u6839\u76EE\u5F55 ",F.default.createElement("code",null,a.storageDir),"\uFF0C\u540C\u65F6\u6E05\u7A7A\u65E7\u76EE\u5F55\u56DE\u6536\u7AD9\uFF0C\u5168\u90E8\u4EFB\u52A1\u8FC1\u51FA\u540E\u6E05\u7406\u63D2\u4EF6\u7F13\u5B58\uFF0C\u5E76\u5728\u6E05\u7A7A\u540E\u79FB\u51FA\u5DF2\u767B\u8BB0\u76EE\u5F55\u3002"),F.default.createElement("div",{className:"vf-storage-confirm-actions"},F.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",disabled:A,onClick:U},"\u786E\u8BA4\u8FC1\u79FB\u5E76\u6E05\u7406"),F.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:A,onClick:()=>c("")},"\u53D6\u6D88"))),p&&F.default.createElement("p",{role:"alert",className:"vf-settings-error"},p),L&&F.default.createElement("p",{role:"status",className:"vf-settings-success"},L),u&&F.default.createElement(F.default.Fragment,null,F.default.createElement("dl",{className:"vf-settings-values vf-settings-values-3"},F.default.createElement("div",null,F.default.createElement("dt",null,"\u4EFB\u52A1\u76EE\u5F55 \xB7 ",u.tasks.partial?"\u90E8\u5206\u7EDF\u8BA1":u.tasks.count+" \u9879"),F.default.createElement("dd",null,Ma(u.tasks.bytes,u.tasks.partial))),F.default.createElement("div",null,F.default.createElement("dt",null,"\u56DE\u6536\u7AD9 \xB7 ",u.trash.partial?"\u90E8\u5206\u7EDF\u8BA1":u.trash.count+" \u9879"),F.default.createElement("dd",null,Ma(u.trash.bytes,u.trash.partial))),u.cache&&F.default.createElement("div",null,F.default.createElement("dt",null,"\u5DE5\u5177\u7F13\u5B58\uFF08.vulfinder-cache\uFF09"),F.default.createElement("dd",null,Ma(u.cache.bytes,u.cache.partial)))),F.default.createElement("p",{role:"status",className:"vf-settings-hint"},u.tasks.partial||u.trash.partial||u.cache?.partial?"\u90E8\u5206\u7EDF\u8BA1\u3002\u5DF2\u8DF3\u8FC7\u94FE\u63A5\u3001\u4E0D\u53EF\u8BFB\u9879\u6216\u8D85\u51FA\u7EDF\u8BA1\u4E0A\u9650\u7684\u6587\u4EF6\u3002":"\u7EDF\u8BA1\u5B8C\u6210\u3002","\u663E\u793A\u6587\u4EF6\u5927\u5C0F\u4E4B\u548C\uFF0C\u5B9E\u9645\u78C1\u76D8\u5360\u7528\u53EF\u80FD\u4E0D\u540C\u3002"),F.default.createElement(os,{usage:u,demo:e.kind==="demo"})))}function or({source:e,artifactDir:a,onSaved:o}){let[r,n]=(0,oe.useState)(null),[s,u]=(0,oe.useState)(""),[l,x]=(0,oe.useState)(!0),[b,v]=(0,oe.useState)(!1),[C,M]=(0,oe.useState)(""),[c,L]=(0,oe.useState)(""),[i,p]=(0,oe.useState)(0);(0,oe.useEffect)(()=>{let w=new AbortController,A=!0;return x(!0),M(""),e.settings(w.signal).then(B=>{A&&(n(B),u(B.storageDir))}).catch(B=>{A&&M(B.message)}).finally(()=>{A&&x(!1)}),()=>{A=!1,w.abort()}},[e,i]);let k=async()=>{v(!0),M(""),L("");try{let w=await e.saveSettings(s.trim());n(w),u(w.storageDir),L(e.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),o()}catch(w){M(w.message)}finally{v(!1)}},T=s.includes("\\")?"\\":"/",h=s.trim().replace(/[\\/]+$/,""),z=h?`${h}${T}tasks${T}<task-id>`:"\u2014",m=h?`${h}${T}.vulfinder-cache`:"\u2014";return oe.default.createElement("div",{className:"vf-settings-form"},oe.default.createElement("div",{className:"vf-settings-section-head"},oe.default.createElement("h3",null,"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E")),l?oe.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"):r&&oe.default.createElement(oe.default.Fragment,null,oe.default.createElement("label",{className:"vf-settings-label"},"\u5B58\u50A8\u6839\u76EE\u5F55",oe.default.createElement("span",{className:"vf-settings-path-field"},oe.default.createElement(xa,{size:15,"aria-hidden":"true"}),oe.default.createElement("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:s,disabled:b,onChange:w=>{u(w.target.value),L(""),M("")}}))),oe.default.createElement("dl",{className:"vf-settings-paths"},oe.default.createElement("div",null,oe.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u76EE\u5F55"),oe.default.createElement("dd",null,oe.default.createElement("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84"},z))),oe.default.createElement("div",null,oe.default.createElement("dt",null,"\u8FD0\u884C\u7F13\u5B58\u76EE\u5F55\uFF08npm / pip / uv / go\uFF09"),oe.default.createElement("dd",null,oe.default.createElement("code",null,m))),a&&oe.default.createElement("div",null,oe.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"),oe.default.createElement("dd",null,oe.default.createElement("code",{"aria-label":"\u5F53\u524D\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84"},a)))),oe.default.createElement("p",{className:"vf-settings-hint"},"\u65B0\u4EFB\u52A1\u6570\u636E\u3001\u5B50\u8FDB\u7A0B\u4E34\u65F6\u6587\u4EF6\uFF08TMP/TEMP\uFF09\u4E0E\u5DE5\u5177\u7F13\u5B58\u5747\u4FDD\u5B58\u5728\u5B58\u50A8\u6839\u76EE\u5F55\u4E0B\uFF0C\u4E0D\u518D\u5360\u7528\u7CFB\u7EDF\u76D8\u3002"),oe.default.createElement("div",{className:"vf-settings-actions"},oe.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:b||s===r.defaultDir,onClick:()=>{u(r.defaultDir),L(""),M("")}},"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"),oe.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:k,disabled:b||!s.trim()||s.trim()===r.storageDir},b?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"))),C&&oe.default.createElement("div",{role:"alert",className:"vf-settings-error"},C,!r&&oe.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:()=>p(w=>w+1)},"\u91CD\u65B0\u8BFB\u53D6")),c&&oe.default.createElement("p",{role:"status",className:"vf-settings-success"},c),r&&!l&&oe.default.createElement(tr,{key:r.storageDir,source:e,value:r,onSettingsUpdated:w=>{n(w),u(w.storageDir),o()}}))}var R=he(require("react"),1),rr=e=>e===null?"\u4E0D\u8BBE\u4E0A\u9650":e===void 0?"\u2014":String(e);function sr({source:e,taskId:a,task:o,onSaved:r}){let[n,s]=(0,R.useState)(!0),[u,l]=(0,R.useState)(3),[x,b]=(0,R.useState)(!1),[v,C]=(0,R.useState)("3"),[M,c]=(0,R.useState)(!1),[L,i]=(0,R.useState)(!1),p=(0,R.useRef)(!1),[k,T]=(0,R.useState)(""),[h,z]=(0,R.useState)(""),[m,w]=(0,R.useState)(0),[A,B]=(0,R.useState)(!1),H=(0,R.useRef)(null),_=(0,R.useRef)(!1);H.current?.taskId!==a&&(H.current=null),o?.taskId===a&&(H.current=o);let U=H.current,S=!!U&&!["done","cancelled"].includes(U.status),N=E=>{b(E===null),C(String(E===null?3:E))};(0,R.useEffect)(()=>{let E=!0,J=new AbortController;return s(!0),B(!1),T(""),z(""),c(!1),_.current=!1,e.settings(J.signal).then(le=>{if(!E)return;let D=le.defaultWorkerLimit===void 0?3:le.defaultWorkerLimit;l(D);let re=H.current,ie=re&&!["done","cancelled"].includes(re.status)&&re.workerLimit!==void 0?re.workerLimit:D;N(ie),_.current=!!re,B(!0)}).catch(le=>{E&&T(le.message)}).finally(()=>{E&&s(!1)}),()=>{E=!1,J.abort()}},[e,a,m]),(0,R.useEffect)(()=>{!A||M||_.current||!U||(S&&U.workerLimit!==void 0&&N(U.workerLimit),_.current=!0)},[A,M,U,S]);let W=x||/^[1-9]\d*$/.test(v)&&Number.isSafeInteger(Number(v)),j=x?null:Number(v),Q=j!==u||S&&U?.workerLimit!==j,Z=()=>{c(!0),z(""),T("")},X=async()=>{if(!(!W||p.current)){p.current=!0,i(!0),T(""),z("");try{let E=await e.configureWorkers(S?U.taskId:null,j);l(E.defaultWorkerLimit),c(!1),z(e.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":E.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),r()}catch(E){T(E.message)}finally{p.current=!1,i(!1)}}};return R.default.createElement("div",{className:"vf-settings-form"},R.default.createElement("div",{className:"vf-settings-section-head"},R.default.createElement("h3",null,"Worker \u5E76\u53D1\u4E0A\u9650")),n?R.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"):A?R.default.createElement(R.default.Fragment,null,R.default.createElement("dl",{className:"vf-settings-values"},U&&R.default.createElement("div",null,R.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),R.default.createElement("dd",null,rr(U.workerLimit))),R.default.createElement("div",null,R.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),R.default.createElement("dd",null,rr(u)))),R.default.createElement("div",{className:"vf-settings-worker-controls"},R.default.createElement("label",{className:"vf-settings-label"},"\u5E76\u53D1\u6570\u91CF",R.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:x?"":v,placeholder:"\u2014",disabled:L||x,onChange:E=>{C(E.target.value),Z()}})),R.default.createElement("label",{className:"vf-settings-switch"},R.default.createElement("input",{type:"checkbox",role:"switch",checked:x,disabled:L,onChange:E=>{b(E.target.checked),Z()}}),"\u4E0D\u8BBE\u4E0A\u9650")),R.default.createElement("p",{className:"vf-settings-hint"},S?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),M&&!W&&R.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"),R.default.createElement("div",{className:"vf-settings-actions"},R.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:X,disabled:L||!W||!Q},L?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"))):null,k&&R.default.createElement("div",{className:"vf-settings-error",role:"alert"},k,R.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:A?X:()=>w(E=>E+1),disabled:L||A&&!W},A?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),h&&R.default.createElement("p",{className:"vf-settings-success",role:"status"},h))}var Y=he(require("react"),1);var Ut={planner:null,worker:null,verifier:null,builder:null},nr=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function qa(e){return{planner:e?.planner||null,worker:e?.worker||null,verifier:e?.verifier||null,builder:e?.builder||null}}function lr(e,a){return e.planner===a.planner&&e.worker===a.worker&&e.verifier===a.verifier&&e.builder===a.builder}function ir({source:e,taskId:a,task:o,onSaved:r}){let[n,s]=(0,Y.useState)(!0),[u,l]=(0,Y.useState)(!1),[x,b]=(0,Y.useState)({available:!1,defaultModel:null,models:[]}),[v,C]=(0,Y.useState)(Ut),[M,c]=(0,Y.useState)(Ut),[L,i]=(0,Y.useState)(!1),[p,k]=(0,Y.useState)(!1),[T,h]=(0,Y.useState)(""),[z,m]=(0,Y.useState)(""),[w,A]=(0,Y.useState)(0),B=(0,Y.useRef)(!1),H=(0,Y.useRef)(null),_=(0,Y.useRef)(!1);H.current?.taskId!==a&&(H.current=null),o?.taskId===a&&(H.current=o);let U=H.current,S=!!U&&!["done","cancelled"].includes(U.status);(0,Y.useEffect)(()=>{let D=!0,re=new AbortController;return s(!0),l(!1),h(""),m(""),i(!1),_.current=!1,Promise.all([e.settings(re.signal),e.models(re.signal)]).then(([ie,f])=>{if(!D)return;let q=qa(ie.defaultRoleModels);b(f),C(q);let $=H.current,de=$&&!["done","cancelled"].includes($.status)&&$.roleModels?qa($.roleModels):q;c(de),_.current=!!$,l(!0)}).catch(ie=>{D&&h(ie.message)}).finally(()=>{D&&s(!1)}),()=>{D=!1,re.abort()}},[e,a,w]),(0,Y.useEffect)(()=>{!u||L||_.current||!U||(S&&U.roleModels&&c(qa(U.roleModels)),_.current=!0)},[u,L,U,S]);let N=(0,Y.useMemo)(()=>{let D=new Map;for(let re of x.models){let ie=re.provider,f=D.get(ie);f||(f={label:re.providerName||re.provider,items:[]},D.set(ie,f)),f.items.push(re)}return[...D.entries()]},[x.models]),W=(0,Y.useMemo)(()=>new Set(x.models.map(D=>D.value)),[x.models]),j=U?.roleModels?qa(U.roleModels):Ut,Q=!lr(M,v)||S&&!lr(M,j),Z=nr.some(D=>M[D.key]!==null),X=(D,re)=>{c(ie=>({...ie,[D]:re||null})),i(!0),m(""),h("")},E=()=>{c(Ut),i(!0),m(""),h("")},J=async()=>{if(!B.current){B.current=!0,k(!0),h(""),m("");try{let D=await e.configureRoleModels(S?U.taskId:null,M);C(qa(D.defaultRoleModels)),c(qa(D.roleModels)),i(!1),m(e.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":D.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),r()}catch(D){h(D.message)}finally{B.current=!1,k(!1)}}},le=x.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${x.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return Y.default.createElement("div",{className:"vf-settings-form"},Y.default.createElement("div",{className:"vf-settings-section-head"},Y.default.createElement("h3",null,"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"),Y.default.createElement("button",{className:"vf-settings-button",type:"button",disabled:n||p,onClick:()=>A(D=>D+1)},Y.default.createElement(Ne,{size:13,className:n?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868")),n?Y.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"):u?Y.default.createElement(Y.default.Fragment,null,x.available?x.models.length===0?Y.default.createElement("p",{className:"vf-settings-hint"},"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"):null:Y.default.createElement("p",{className:"vf-settings-hint"},"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"),Y.default.createElement("div",{className:"vf-settings-models"},nr.map(({key:D,label:re,hint:ie})=>{let f=M[D]??"",q=!!(f&&!W.has(f));return Y.default.createElement("label",{className:"vf-settings-model-row",key:D,title:ie},Y.default.createElement("span",null,re),Y.default.createElement("select",{className:"vf-settings-input","aria-label":`${re}\u6A21\u578B`,value:f,disabled:p||!x.available&&!f,onChange:$=>X(D,$.target.value)},Y.default.createElement("option",{value:""},le),q&&Y.default.createElement("option",{value:f},f,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"),N.map(([$,de])=>Y.default.createElement("optgroup",{key:$,label:de.label},de.items.map(me=>Y.default.createElement("option",{key:me.value,value:me.value},me.name===me.id?me.id:`${me.name} (${me.id})`))))))})),Y.default.createElement("p",{className:"vf-settings-hint"},S?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),Y.default.createElement("div",{className:"vf-settings-actions"},Z&&Y.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:E,disabled:p},"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"),Y.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:J,disabled:p||!Q},p?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"))):null,T&&Y.default.createElement("div",{className:"vf-settings-error",role:"alert"},T,Y.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:u?J:()=>A(D=>D+1),disabled:p},u?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),z&&Y.default.createElement("p",{className:"vf-settings-success",role:"status"},z))}var ee=he(require("react"),1),Et=4,rs=[{value:0,label:"\u4E0D\u9650\uFF08\u5168\u90E8\u590D\u6838\uFF09",desc:"\u6240\u6709\u53D1\u73B0\u5747\u81EA\u52A8\u9001 Verifier \u590D\u6D4B"},{value:.1,label:"\u4F4E\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 0.1\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30 0.0 \u5206\u6761\u76EE"},{value:4,label:"\u4E2D\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 4.0\uFF0C\u9ED8\u8BA4\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30\u4F4E\u5371\u6761\u76EE\uFF0C\u8282\u7701 Verifier \u5F00\u9500"},{value:7,label:"\u9AD8\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 7.0\uFF09",desc:"\u4EC5\u81EA\u52A8\u590D\u6838\u9884\u4F30\u9AD8\u5371\u4E0E\u5371\u6025\u6761\u76EE"}];function $t(e){return e===void 0?"\u2014":e<=0?"\u4E0D\u9650\uFF08\u5168\u90E8\uFF09":e===.1?"\u4F4E\u5371 \u2265 0.1":e===4?"\u4E2D\u5371 \u2265 4.0":e===7?"\u9AD8\u5371 \u2265 7.0":`CVSS \u2265 ${e.toFixed(1)}`}function dr({source:e,taskId:a,task:o,onSaved:r}){let[n,s]=(0,ee.useState)(!0),[u,l]=(0,ee.useState)(!1),[x,b]=(0,ee.useState)(Et),[v,C]=(0,ee.useState)(Et.toFixed(1)),[M,c]=(0,ee.useState)(!1),[L,i]=(0,ee.useState)(!1),[p,k]=(0,ee.useState)(""),[T,h]=(0,ee.useState)(""),[z,m]=(0,ee.useState)(0),w=(0,ee.useRef)(!1),A=(0,ee.useRef)(null),B=(0,ee.useRef)(!1);A.current?.taskId!==a&&(A.current=null),o?.taskId===a&&(A.current=o);let H=A.current,_=!!H&&!["done","cancelled"].includes(H.status);(0,ee.useEffect)(()=>{let X=!0,E=new AbortController;return s(!0),l(!1),k(""),h(""),c(!1),B.current=!1,e.settings(E.signal).then(J=>{if(!X)return;let le=typeof J.defaultVerifyMinScore=="number"?J.defaultVerifyMinScore:Et;b(le);let D=A.current,re=D&&!["done","cancelled"].includes(D.status)&&typeof D.verifyMinScore=="number"?D.verifyMinScore:le;C(String(re)),B.current=!!D,l(!0)}).catch(J=>{X&&k(J.message)}).finally(()=>{X&&s(!1)}),()=>{X=!1,E.abort()}},[e,a,z]),(0,ee.useEffect)(()=>{!u||M||B.current||!H||(_&&typeof H.verifyMinScore=="number"&&C(String(H.verifyMinScore)),B.current=!0)},[u,M,H,_]);let U=Number(v),S=v.trim()!==""&&Number.isFinite(U)&&U>=0&&U<=10,N=S?Math.round(U*10)/10:Et,W=typeof H?.verifyMinScore=="number"?H.verifyMinScore:x,j=N!==x||_&&W!==N,Q=X=>{C(String(X)),c(!0),h(""),k("")},Z=async()=>{if(!(!S||w.current)){w.current=!0,i(!0),k(""),h("");try{let X=await e.configureVerifyThreshold(_?H.taskId:null,N);b(X.defaultVerifyMinScore??N),C(String(X.verifyMinScore)),c(!1),h(e.kind==="demo"?"\u6F14\u793A\u590D\u6838\u9608\u503C\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":X.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u53D1\u73B0\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u9608\u503C\u5206\u6D41\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u590D\u6838\u9608\u503C\u3002"),r()}catch(X){k(X.message)}finally{w.current=!1,i(!1)}}};return ee.default.createElement("div",{className:"vf-settings-form"},ee.default.createElement("div",{className:"vf-settings-section-head"},ee.default.createElement("h3",null,"\u81EA\u52A8\u590D\u6838\u6700\u4F4E\u6863\u4F4D")),n?ee.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u590D\u6838\u9608\u503C\u2026"):u?ee.default.createElement(ee.default.Fragment,null,ee.default.createElement("dl",{className:"vf-settings-values"},H&&ee.default.createElement("div",null,ee.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),ee.default.createElement("dd",null,$t(H.verifyMinScore))),ee.default.createElement("div",null,ee.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),ee.default.createElement("dd",null,$t(x)))),ee.default.createElement("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u5FEB\u6377\u590D\u6838\u6863\u4F4D"},rs.map(X=>{let E=S&&N===X.value;return ee.default.createElement("button",{key:X.value,type:"button",role:"radio","aria-checked":E,className:`vf-settings-preset ${E?"is-active":""}`,disabled:L,onClick:()=>Q(X.value)},ee.default.createElement("strong",null,X.label),ee.default.createElement("span",null,X.desc))})),ee.default.createElement("label",{className:"vf-settings-label"},"\u81EA\u5B9A\u4E49\u6700\u4F4E CVSS \u5206\u6570\uFF080.0 \u2013 10.0\uFF09",ee.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u81EA\u5B9A\u4E49\u6700\u4F4E\u590D\u6838 CVSS \u5206\u6570",min:"0",max:"10",step:"0.1",value:v,disabled:L,onChange:X=>{C(X.target.value),c(!0),h(""),k("")}})),ee.default.createElement("p",{className:"vf-settings-hint"},"\u4F4E\u4E8E\u9608\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF08PR:H\uFF09\u7684\u53D1\u73B0\u4F1A\u9ED8\u8BA4\u6298\u53E0\u3001\u4E0D\u81EA\u52A8\u6D88\u8017 Verifier\uFF1B\u672C\u5730\u6743\u9650\uFF08AV:L\uFF09\u4E0D\u53D7\u6B64\u9650\u5236\u3002\u82E5\u8BE5\u6761\u76EE\u662F\u653B\u51FB\u94FE\u73AF\u8282\uFF0C\u4ECD\u53EF\u5728\u53D1\u73B0\u5217\u8868\u70B9\u51FB\u300C\u4ECD\u8981\u590D\u6838\u300D\u6216\u7531 Planner \u5F3A\u5236\u9001\u9A8C\u3002"),M&&!S&&ee.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165 0 \u5230 10 \u4E4B\u95F4\u7684\u6570\u5B57\uFF080 \u8868\u793A\u4E0D\u8BBE\u9608\u503C\u3001\u5168\u90E8\u590D\u6838\uFF09\u3002"),ee.default.createElement("div",{className:"vf-settings-actions"},ee.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:Z,disabled:L||!S||!j},L?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u590D\u6838\u9608\u503C"))):null,p&&ee.default.createElement("div",{className:"vf-settings-error",role:"alert"},p,ee.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:u?Z:()=>m(X=>X+1),disabled:L||u&&!S},u?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),T&&ee.default.createElement("p",{className:"vf-settings-success",role:"status"},T))}var G=he(require("react"),1),Ue={maxWorkerExploreSteps:200,workerWrapupGraceSeconds:120,coldDebounceRounds:3};function ea(e){return{maxWorkerExploreSteps:e&&Object.hasOwn(e,"maxWorkerExploreSteps")?e.maxWorkerExploreSteps??null:Ue.maxWorkerExploreSteps,workerWrapupGraceSeconds:typeof e?.workerWrapupGraceSeconds=="number"?e.workerWrapupGraceSeconds:Ue.workerWrapupGraceSeconds,coldDebounceRounds:e&&Object.hasOwn(e,"coldDebounceRounds")?e.coldDebounceRounds??null:Ue.coldDebounceRounds}}function ur(e){let a=ea(e),o=a.maxWorkerExploreSteps===null?"\u6B65\u6570\u4E0D\u9650":`${a.maxWorkerExploreSteps}\u6B65/${a.workerWrapupGraceSeconds}\u79D2\u62A2\u6551`,r=a.coldDebounceRounds===null?"\u4E0D\u6298\u53E0":`${a.coldDebounceRounds}\u8F6E\u51B7\u6298\u53E0`;return`${o} \xB7 ${r}`}function fr(e){if(!e)return"\u2014";let a=ea(e);return a.maxWorkerExploreSteps===null?"\u4E0D\u8BBE\u4E0A\u9650":`${a.maxWorkerExploreSteps} \u6B65\uFF08\u5BBD\u9650 ${a.workerWrapupGraceSeconds} \u79D2\uFF09`}function cr(e){if(!e)return"\u2014";let a=ea(e);return a.coldDebounceRounds===null?"\u4E0D\u81EA\u52A8\u6298\u53E0":`\u9759\u9ED8 \u2265 ${a.coldDebounceRounds} \u8F6E`}function uo(e,a){return e.maxWorkerExploreSteps===a.maxWorkerExploreSteps&&e.workerWrapupGraceSeconds===a.workerWrapupGraceSeconds&&e.coldDebounceRounds===a.coldDebounceRounds}function pr({source:e,taskId:a,task:o,onSaved:r}){let[n,s]=(0,G.useState)(!0),[u,l]=(0,G.useState)(!1),[x,b]=(0,G.useState)(Ue),[v,C]=(0,G.useState)(!1),[M,c]=(0,G.useState)(String(Ue.maxWorkerExploreSteps)),[L,i]=(0,G.useState)(String(Ue.workerWrapupGraceSeconds)),[p,k]=(0,G.useState)(!1),[T,h]=(0,G.useState)(String(Ue.coldDebounceRounds)),[z,m]=(0,G.useState)(!1),[w,A]=(0,G.useState)(!1),[B,H]=(0,G.useState)(""),[_,U]=(0,G.useState)(""),[S,N]=(0,G.useState)(0),W=(0,G.useRef)(!1),j=(0,G.useRef)(null),Q=(0,G.useRef)(!1);j.current?.taskId!==a&&(j.current=null),o?.taskId===a&&(j.current=o);let Z=j.current,X=!!Z&&!["done","cancelled"].includes(Z.status),E=se=>{C(se.maxWorkerExploreSteps===null),c(String(se.maxWorkerExploreSteps??Ue.maxWorkerExploreSteps)),i(String(se.workerWrapupGraceSeconds)),k(se.coldDebounceRounds===null),h(String(se.coldDebounceRounds??Ue.coldDebounceRounds))};(0,G.useEffect)(()=>{let se=!0,Ke=new AbortController;return s(!0),l(!1),H(""),U(""),m(!1),Q.current=!1,e.settings(Ke.signal).then(Ee=>{if(!se)return;let ua=ea(Ee.defaultRuntimePolicy);b(ua);let Te=j.current,$e=Te&&!["done","cancelled"].includes(Te.status)&&Te.runtimePolicy?ea(Te.runtimePolicy):ua;E($e),Q.current=!!Te,l(!0)}).catch(Ee=>{se&&H(Ee.message)}).finally(()=>{se&&s(!1)}),()=>{se=!1,Ke.abort()}},[e,a,S]),(0,G.useEffect)(()=>{!u||z||Q.current||!Z||(X&&Z.runtimePolicy&&E(ea(Z.runtimePolicy)),Q.current=!0)},[u,z,Z,X]);let J=Number(M),le=v||/^[1-9]\d*$/.test(M.trim())&&Number.isInteger(J)&&J>=1&&J<=1e5,D=Number(L),re=/^[1-9]\d*$/.test(L.trim())&&Number.isInteger(D)&&D>=5&&D<=3600,ie=Number(T),f=p||/^[1-9]\d*$/.test(T.trim())&&Number.isInteger(ie)&&ie>=1&&ie<=100,q=le&&re&&f,$={maxWorkerExploreSteps:v?null:le?J:200,workerWrapupGraceSeconds:re?D:120,coldDebounceRounds:p?null:f?ie:3},de=Z?.runtimePolicy?ea(Z.runtimePolicy):x,me=!uo($,x)||X&&!uo($,de),ce=()=>{m(!0),U(""),H("")},ve=()=>{E(Ue),ce()},ye=async()=>{if(!(!q||W.current)){W.current=!0,A(!0),H(""),U("");try{let se=await e.configureRuntimePolicy(X?Z.taskId:null,$),Ke=ea(se.defaultRuntimePolicy??se.runtimePolicy);b(Ke),E(ea(se.runtimePolicy)),m(!1),U(e.kind==="demo"?"\u6F14\u793A\u8FD0\u884C\u7B56\u7565\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":se.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u8FD0\u884C\u7B56\u7565\u6267\u884C\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u8FD0\u884C\u7B56\u7565\u3002"),r()}catch(se){H(se.message)}finally{W.current=!1,A(!1)}}};return G.default.createElement("div",{className:"vf-settings-form"},G.default.createElement("div",{className:"vf-settings-section-head"},G.default.createElement("h3",null,"\u4E34\u7EC8\u62A2\u6551\u4E0E\u56FE\u8C31\u8BB0\u5FC6")),n?G.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u7B56\u7565\u8BBE\u7F6E\u2026"):u?G.default.createElement(G.default.Fragment,null,G.default.createElement("dl",{className:"vf-settings-values"},Z&&G.default.createElement("div",null,G.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),G.default.createElement("dd",null,ur(Z.runtimePolicy??x))),G.default.createElement("div",null,G.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),G.default.createElement("dd",null,ur(x)))),G.default.createElement("div",{className:"vf-settings-worker-controls"},G.default.createElement("label",{className:"vf-settings-label"},"\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\uFF081 \u2013 100000\uFF09",G.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650",min:"1",max:"100000",step:"10",value:v?"":M,placeholder:"\u2014",disabled:w||v,onChange:se=>{c(se.target.value),ce()}})),G.default.createElement("label",{className:"vf-settings-switch"},G.default.createElement("input",{type:"checkbox",role:"switch",checked:v,disabled:w,onChange:se=>{C(se.target.checked),ce()}}),"\u4E0D\u8BBE\u4E0A\u9650")),G.default.createElement("label",{className:"vf-settings-label"},"\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF0C5 \u2013 3600\uFF09",G.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF09",min:"5",max:"3600",step:"10",value:L,disabled:w,onChange:se=>{i(se.target.value),ce()}})),G.default.createElement("p",{className:"vf-settings-hint"},"\u5355\u4E2A Worker \u8FBE\u5230\u63A2\u7D22\u6B65\u6570\u540E\u81EA\u52A8\u8FDB\u5165\u300C\u7981\u63A2\u6D4B\u3001\u53EA\u5199\u56DE\u300D\u9636\u6BB5\uFF0C\u5728\u5BBD\u9650\u65F6\u95F4\u5185\u628A\u5DF2\u53D1\u73B0\u7684\u4E8B\u5B9E\u4E0E\u7EBF\u7D22\u5199\u56DE\u56FE\u8C31\uFF1B\u8D85\u65F6\u4EC5\u7ED3\u7B97\u8BE5\u610F\u56FE\uFF0C\u4E0D\u4E2D\u65AD\u6574\u573A\u4EFB\u52A1\u3002"),G.default.createElement("div",{className:"vf-settings-worker-controls"},G.default.createElement("label",{className:"vf-settings-label"},"\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21\uFF081 \u2013 100\uFF09",G.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21",min:"1",max:"100",step:"1",value:p?"":T,placeholder:"\u2014",disabled:w||p,onChange:se=>{h(se.target.value),ce()}})),G.default.createElement("label",{className:"vf-settings-switch"},G.default.createElement("input",{type:"checkbox",role:"switch",checked:p,disabled:w,onChange:se=>{k(se.target.checked),ce()}}),"\u4E0D\u81EA\u52A8\u6298\u53E0")),G.default.createElement("p",{className:"vf-settings-hint"},"\u5DF2\u5B8C\u7ED3\u3001\u65E0\u6D3B\u8DC3\u4E0B\u6E38\u4E14\u65E0\u6709\u6548\u6F0F\u6D1E\u7684\u5206\u652F\u9759\u9ED8\u6EE1\u8BE5\u8F6E\u6570\u540E\u81EA\u52A8\u6298\u53E0\u4E3A\u6458\u8981\uFF1B\u653B\u51FB\u9762\u4E0E\u9AD8\u5371 Sink \u70ED\u951A\u70B9\u59CB\u7EC8\u7F6E\u9876\u5E38\u9A7B\uFF0C\u5F15\u7528\u540E\u81EA\u52A8\u590D\u6D3B\u3002"),z&&!le&&G.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\u8BF7\u8F93\u5165 1 \u2013 100000 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u8BBE\u4E0A\u9650\u3002"),z&&!re&&G.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u62A2\u6551\u5BBD\u9650\u65F6\u957F\u8BF7\u8F93\u5165 5 \u2013 3600 \u79D2\u4E4B\u95F4\u7684\u6574\u6570\u3002"),z&&!f&&G.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u51B7\u5206\u652F\u6298\u53E0\u8F6E\u6B21\u8BF7\u8F93\u5165 1 \u2013 100 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u81EA\u52A8\u6298\u53E0\u3002"),G.default.createElement("div",{className:"vf-settings-actions"},G.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:ve,disabled:w||uo($,Ue)},"\u6062\u590D\u9ED8\u8BA4"),G.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:ye,disabled:w||!q||!me},w?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u7B56\u7565\u8BBE\u7F6E"))):null,B&&G.default.createElement("div",{className:"vf-settings-error",role:"alert"},B,G.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:u?ye:()=>N(se=>se+1),disabled:w||u&&!q},u?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),_&&G.default.createElement("p",{className:"vf-settings-success",role:"status"},_))}var I=he(require("react"),1);function Oa(e){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=0?e:null}function Lt(e){return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(a=>String(a).padStart(2,"0")).join(":")}function ss(e){if(!Number.isFinite(e)||e<=0)return"0 B";let a=["B","KB","MB","GB"],o=e,r=0;for(;o>=1024&&r<a.length-1;)o/=1024,r+=1;return`${o>=100||r===0?o.toFixed(0):o.toFixed(1)} ${a[r]}`}function ns({task:e}){let a=e.timeBudget,o=Oa(a?.maxSeconds),r=Oa(a?.elapsedSeconds),n=e.status==="paused_budget";if(!a)return I.default.createElement("p",{className:"vf-settings-hint"},n?"\u5DF2\u56E0\u9884\u7B97\u6682\u505C\u3002":"","\u5F53\u524D\u5FEB\u7167\u6CA1\u6709\u672C\u8F6E\u8BA1\u65F6\u4FE1\u606F\u3002");let s=o&&r!==null?Math.floor(r/o*100):null;return I.default.createElement("div",{className:"vf-budget","data-warning":n||o===null||(s??0)>=80},I.default.createElement("div",{className:"vf-settings-section-head"},I.default.createElement("h3",null,"\u672C\u8F6E\u65F6\u95F4\u9884\u7B97"),I.default.createElement("strong",null,n?"\u9884\u7B97\u6682\u505C":a.maxSeconds===null?"\u672A\u8BBE\u7F6E\u4E0A\u9650":s!==null?s+"%":"\u2014")),s!==null&&I.default.createElement("progress",{"aria-label":"\u65F6\u95F4\u9884\u7B97\u4F7F\u7528\u7387",max:100,value:Math.min(100,s)}),I.default.createElement("div",{className:"vf-budget-time"},r!==null&&I.default.createElement("span",null,"\u5DF2\u7528 ",Lt(r)),o!==null&&I.default.createElement("span",null,"\u4E0A\u9650 ",Lt(o))),I.default.createElement("p",{className:"vf-settings-hint"},n?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u4EBA\u5DE5\u51B3\u5B9A\u3002":a.maxSeconds===null?"\u6B64\u8F6E\u6CA1\u6709\u65F6\u95F4\u4E0A\u9650\uFF0C\u8BF7\u7559\u610F\u8D44\u6E90\u6D88\u8017\u3002":"\u8BA1\u65F6\u4ECE\u672C\u8F6E\u542F\u52A8\u5F00\u59CB\u3002\u8FBE\u5230\u4E0A\u9650\u540E\uFF0C\u7CFB\u7EDF\u5728\u9884\u7B97\u68C0\u67E5\u65F6\u6682\u505C\u3002"))}function mr({source:e,task:a,onSaved:o,onImported:r}){let[n,s]=(0,I.useState)(!1),[u,l]=(0,I.useState)(""),[x,b]=(0,I.useState)("full"),[v,C]=(0,I.useState)(!1),[M,c]=(0,I.useState)(null),[L,i]=(0,I.useState)(!1),[p,k]=(0,I.useState)(!1),[T,h]=(0,I.useState)(""),z=(0,I.useRef)(null),[m,w]=(0,I.useState)(null),[A,B]=(0,I.useState)(!0),[H,_]=(0,I.useState)(!0),[U,S]=(0,I.useState)(!1),[N,W]=(0,I.useState)(null);(0,I.useEffect)(()=>{if(!n)return;let D=setTimeout(()=>s(!1),1800);return()=>clearTimeout(D)},[n]),(0,I.useEffect)(()=>{c(null),h(""),l("")},[a?.taskId,x]);let j=D=>Oa(D)?.toLocaleString("zh-CN")??"\u2014",Q=a?[["Worker \u4E0A\u9650",a.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":a.workerLimit??"\u2014"],["\u590D\u6838\u9608\u503C",$t(a.verifyMinScore)],["\u5355\u610F\u56FE\u6B65\u6570",fr(a.runtimePolicy)],["\u51B7\u5206\u652F\u6298\u53E0",cr(a.runtimePolicy)],["\u6392\u961F Worker",a.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",j(a.usage?.calls)],["\u5DE5\u5177\u8C03\u7528",j(a.stats?.toolCalls)],["\u8F93\u5165 Token",j(a.usage?.inputTokens)],["\u8F93\u51FA Token",j(a.usage?.outputTokens)]]:[],Z=async()=>{if(a)try{await navigator.clipboard.writeText(JSON.stringify(a,null,2)),s(!0),l("")}catch{s(!1),l("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}},X=async()=>{if(!a||typeof e.checkArchive!="function")return null;C(!0),l("");try{let D=await e.checkArchive(a.taskId,x);return c(D),D}catch(D){return l(D.message),null}finally{C(!1)}},E=async()=>{if(!(!a||L)){i(!0),l(""),h("");try{let D=M;if((!D||D.taskId!==a.taskId||D.mode!==x)&&(D=await X()),D&&!D.ok){l("\u5B8C\u6574\u6027\u68C0\u67E5\u53D1\u73B0\u4E25\u91CD\u7F3A\u5931\u9879\uFF0C\u8BF7\u5148\u67E5\u770B\u4E0B\u65B9\u68C0\u67E5\u7ED3\u679C\u540E\u518D\u51B3\u5B9A\u662F\u5426\u5904\u7406\u3002");return}if(e.kind==="demo"||typeof e.exportArchiveUrl!="function"){h("\u6F14\u793A\u6A21\u5F0F\u5DF2\u5B8C\u6210\u5B8C\u6574\u6027\u68C0\u67E5\uFF08\u4EC5\u5B9E\u65F6\u63A7\u5236\u53F0\u652F\u6301\u4E0B\u8F7D\u771F\u5B9E ZIP \u6587\u4EF6\uFF09\u3002");return}let re=e.exportArchiveUrl(a.taskId,x),ie=document.createElement("a");ie.href=re,ie.download=`${a.taskId}-${x}.zip`,document.body.appendChild(ie),ie.click(),ie.remove(),h(x==="full"?"\u5DF2\u5F00\u59CB\u4E0B\u8F7D\u5B8C\u6574\u4EFB\u52A1 ZIP \u5F52\u6863\uFF08\u542B\u4E8B\u4EF6\u65E5\u5FD7\u3001\u56FE\u8C31\u3001\u62A5\u544A\u4E0E\u8D39\u7528\u5FEB\u7167\uFF09\u3002":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D\u4EC5\u62A5\u544A ZIP \u5F52\u6863\uFF08\u542B\u6C47\u603B Markdown\u3001\u6F0F\u6D1E\u4E0E\u9A8C\u8BC1\u62A5\u544A\uFF09\u3002")}catch(D){l(D.message)}finally{i(!1)}}},J=async()=>{if(!(!a||p||typeof e.setTaskArchived!="function")){k(!0),l(""),h("");try{let D=!a.archived;await e.setTaskArchived(a.taskId,D),h(D?"\u4EFB\u52A1\u5DF2\u8BBE\u4E3A\u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F\u3002":"\u5DF2\u89E3\u9664\u5F52\u6863\u53EA\u8BFB\u4FDD\u62A4\u3002"),o()}catch(D){l(D.message)}finally{k(!1)}}},le=async()=>{if(!(!m||U||typeof e.importArchive!="function")){S(!0),l(""),W(null);try{let D=await e.importArchive(m,{readOnly:A,conflict:H?"rename":"reject"});W(D),w(null),z.current&&(z.current.value=""),o()}catch(D){l(D.message)}finally{S(!1)}}};return I.default.createElement("div",{className:"vf-settings-form"},a?I.default.createElement(I.default.Fragment,null,I.default.createElement("div",{className:"vf-settings-section-head"},I.default.createElement("h3",null,"\u4EFB\u52A1\u4FE1\u606F\u4E0E\u5F52\u6863\u4FDD\u62A4"),a.archived&&I.default.createElement("span",{className:"vf-archive-pill"},I.default.createElement(Oe,{size:11})," \u5F52\u6863\u53EA\u8BFB")),I.default.createElement("div",{className:"vf-settings-task-id"},I.default.createElement("span",null,"\u4EFB\u52A1 ID"),I.default.createElement("code",{title:a.taskId},a.taskId)),I.default.createElement("div",{className:"vf-archive-card"},I.default.createElement("div",{className:"vf-archive-card-head"},I.default.createElement("div",null,I.default.createElement("strong",null,a.archived?"\u5F53\u524D\u4E3A\u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F":"\u5F53\u524D\u4E3A\u53EF\u7F16\u8F91\u4EFB\u52A1"),I.default.createElement("p",{className:"vf-settings-hint"},a.archived?`\u4EC5\u652F\u6301\u53EA\u8BFB\u6D4F\u89C8\u3001\u67E5\u770B\u62A5\u544A\u4E0E\u5BFC\u51FA${a.archiveMeta?.source==="imported"?"\uFF08\u6765\u81EA ZIP \u5BFC\u5165\uFF09":""}\u3002`:"\u5F52\u6863\u540E\u5C06\u9501\u5B9A\u72B6\u6001\u4E0E\u5BA1\u6838\u8BB0\u5F55\uFF0C\u9632\u6B62\u8BEF\u64CD\u4F5C\u4FEE\u6539\u5B9E\u9A8C\u6570\u636E\u3002")),I.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:p||!a.archived&&a.status==="running",title:!a.archived&&a.status==="running"?"\u8BF7\u5148\u6682\u505C\u6216\u7B49\u5F85\u8FD0\u884C\u7ED3\u675F\u540E\u518D\u5F52\u6863":void 0,onClick:()=>void J()},p?I.default.createElement(ue,{size:13,className:"vf-spin"}):a.archived?I.default.createElement(na,{size:13}):I.default.createElement(Oe,{size:13}),a.archived?"\u89E3\u9664\u5F52\u6863":"\u8BBE\u4E3A\u5F52\u6863\u53EA\u8BFB"))),I.default.createElement("div",{className:"vf-archive-card"},I.default.createElement("div",{className:"vf-settings-section-head"},I.default.createElement("h3",null,I.default.createElement(et,{size:13})," \u5BFC\u51FA\u4EFB\u52A1\u5F52\u6863 (ZIP)")),I.default.createElement("div",{className:"vf-archive-modes",role:"radiogroup","aria-label":"\u5BFC\u51FA\u5185\u5BB9\u8303\u56F4"},I.default.createElement("label",{className:x==="full"?"is-selected":""},I.default.createElement("input",{type:"radio",name:"vf-export-mode",checked:x==="full",onChange:()=>b("full")}),I.default.createElement("span",null,I.default.createElement("b",null,"\u5B8C\u6574\u4EFB\u52A1\u6570\u636E"),I.default.createElement("small",null,"\u5305\u542B state.json\u3001events.jsonl\u3001\u62A5\u544A\u3001\u8BC1\u636E\u4E0E\u8D39\u7528\u5FEB\u7167\uFF0C\u53EF\u8DE8\u673A\u91CD\u65B0\u5BFC\u5165"))),I.default.createElement("label",{className:x==="reports"?"is-selected":""},I.default.createElement("input",{type:"radio",name:"vf-export-mode",checked:x==="reports",onChange:()=>b("reports")}),I.default.createElement("span",null,I.default.createElement("b",null,"\u4EC5\u5BFC\u51FA\u62A5\u544A"),I.default.createElement("small",null,"\u4EC5\u5305\u542B SUMMARY.md\u3001\u6F0F\u6D1E/\u9A8C\u8BC1\u62A5\u544A Markdown\u3001\u4EBA\u5DE5\u5BA1\u6838\u4E0E\u65F6\u95F4\u7EBF")))),I.default.createElement("div",{className:"vf-settings-actions"},I.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:v||L,onClick:()=>void X()},v?I.default.createElement(ue,{size:13,className:"vf-spin"}):I.default.createElement(Ca,{size:13}),v?"\u68C0\u67E5\u4E2D\u2026":"\u5BFC\u51FA\u524D\u5B8C\u6574\u6027\u68C0\u67E5"),I.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",disabled:v||L,onClick:()=>void E()},L?I.default.createElement(ue,{size:13,className:"vf-spin"}):I.default.createElement(va,{size:13}),L?"\u6B63\u5728\u6253\u5305\u2026":x==="full"?"\u5BFC\u51FA\u5B8C\u6574 ZIP":"\u5BFC\u51FA\u62A5\u544A ZIP")),M&&I.default.createElement("div",{className:`vf-integrity-box ${M.ok?"is-ok":"is-fail"}`},I.default.createElement("div",{className:"vf-integrity-head"},I.default.createElement("strong",null,M.ok?I.default.createElement(Ae,{size:13}):I.default.createElement(ze,{size:13}),M.ok?"\u5B8C\u6574\u6027\u68C0\u67E5\u901A\u8FC7":"\u5B8C\u6574\u6027\u68C0\u67E5\u5B58\u5728\u9519\u8BEF"),I.default.createElement("span",null,"\u7EA6 ",M.summary.fileCount," \u4E2A\u6587\u4EF6 \xB7 ",ss(M.summary.totalBytes))),I.default.createElement("ul",{className:"vf-integrity-list"},M.checks.map(D=>I.default.createElement("li",{key:D.key,className:`st-${D.status}`},I.default.createElement("span",null,D.status==="pass"?I.default.createElement(Ae,{size:11}):D.status==="warn"?I.default.createElement(je,{size:11}):I.default.createElement(ze,{size:11}),D.label),I.default.createElement("small",null,D.detail)))),M.warnings.length>0&&I.default.createElement("p",{className:"vf-settings-hint"},M.warnings.join(" ")))),I.default.createElement(ns,{task:a}),I.default.createElement("dl",{className:"vf-settings-values"},Q.map(([D,re])=>I.default.createElement("div",{key:D},I.default.createElement("dt",null,D),I.default.createElement("dd",null,re)))),I.default.createElement("div",{className:"vf-settings-actions"},I.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:Z},n?I.default.createElement(Ya,{size:14}):I.default.createElement(Ra,{size:14}),n?"\u5DF2\u590D\u5236\u5B8C\u6574 JSON":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167 (JSON)"))):I.default.createElement("p",{className:"vf-settings-hint"},"\u5C1A\u672A\u9009\u4E2D\u4EFB\u52A1\u3002\u4F60\u53EF\u4EE5\u76F4\u63A5\u5728\u4E0B\u65B9\u5BFC\u5165\u5386\u53F2\u4EFB\u52A1 ZIP \u5F52\u6863\u3002"),I.default.createElement("div",{className:"vf-archive-card"},I.default.createElement("div",{className:"vf-settings-section-head"},I.default.createElement("h3",null,I.default.createElement(Be,{size:13})," \u5BFC\u5165\u5386\u53F2\u4EFB\u52A1 (ZIP)")),I.default.createElement("p",{className:"vf-settings-hint"},"\u652F\u6301\u5BFC\u5165\u300C\u5B8C\u6574\u4EFB\u52A1\u6570\u636E\u300DZIP \u5305\u3002\u6587\u4EF6\u5C06\u76F4\u63A5\u89E3\u538B\u5230\u5F53\u524D\u5B58\u50A8\u6839\u76EE\u5F55\uFF08\u4E0D\u5360\u7528 C \u76D8\u7A7A\u95F4\uFF09\u3002"),I.default.createElement("div",{className:"vf-import-picker"},I.default.createElement("input",{ref:z,type:"file",accept:".zip,application/zip","aria-label":"\u9009\u62E9\u4EFB\u52A1\u5F52\u6863 ZIP \u6587\u4EF6",onChange:D=>{w(D.target.files?.[0]??null),W(null),l("")}})),I.default.createElement("div",{className:"vf-import-options"},I.default.createElement("label",null,I.default.createElement("input",{type:"checkbox",checked:A,onChange:D=>B(D.target.checked)}),"\u5BFC\u5165\u540E\u8BBE\u4E3A\u5F52\u6863\u53EA\u8BFB\u6D4F\u89C8\uFF08\u63A8\u8350\uFF09"),I.default.createElement("label",null,I.default.createElement("input",{type:"checkbox",checked:H,onChange:D=>_(D.target.checked)}),"\u82E5\u4EFB\u52A1 ID \u51B2\u7A81\u81EA\u52A8\u91CD\u547D\u540D\u4FDD\u7559")),I.default.createElement("div",{className:"vf-settings-actions"},I.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",disabled:!m||U,onClick:()=>void le()},U?I.default.createElement(ue,{size:13,className:"vf-spin"}):I.default.createElement(Sa,{size:13}),U?"\u6B63\u5728\u5BFC\u5165\u5E76\u6821\u9A8C\u2026":"\u5BFC\u5165\u5386\u53F2\u4EFB\u52A1")),N&&I.default.createElement("div",{className:"vf-import-success",role:"status"},I.default.createElement("div",null,I.default.createElement("b",null,"\u5BFC\u5165\u6210\u529F\uFF1A",N.title),I.default.createElement("p",null,"\u4EFB\u52A1 ID\uFF1A",I.default.createElement("code",null,N.taskId),N.renamed?"\uFF08\u51B2\u7A81\u5DF2\u81EA\u52A8\u91CD\u547D\u540D\uFF09":""," \xB7 ",N.findingsCount," \u6761\u53D1\u73B0 \xB7"," ",N.archived?"\u5F52\u6863\u53EA\u8BFB":"\u53EF\u7F16\u8F91")),r&&I.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:()=>r(N.taskId)},"\u6253\u5F00\u6B64\u4EFB\u52A1"))),T&&I.default.createElement("p",{className:"vf-settings-success",role:"status"},T),u&&I.default.createElement("p",{className:"vf-settings-error",role:"alert"},u))}var Ua=[{key:"display",label:"\u663E\u793A",Icon:lt},{key:"storage",label:"\u5B58\u50A8",Icon:xa},{key:"workers",label:"\u5E76\u53D1",Icon:De},{key:"models",label:"\u6A21\u578B",Icon:Ye},{key:"verify",label:"\u590D\u6838",Icon:Ca},{key:"policy",label:"\u7B56\u7565",Icon:wa},{key:"task",label:"\u5F52\u6863",Icon:Be}];function vr({id:e,source:a,taskId:o,task:r,initialTab:n="display",onImported:s,onSaved:u,onClose:l}){let x=Math.max(0,Ua.findIndex(i=>i.key===n)),[b,v]=(0,fe.useState)(x),C=(0,fe.useRef)([]),M=(0,fe.useRef)(null);(0,fe.useEffect)(()=>{let i=Ua.findIndex(p=>p.key===n);i>=0&&v(i)},[n]),(0,fe.useEffect)(()=>{C.current[b]?.focus()},[]),(0,fe.useEffect)(()=>{M.current?.scrollTo(0,0)},[b]);function c(i,p){let k=Ua.length-1,T;switch(i.key){case"ArrowLeft":T=p===0?k:p-1;break;case"ArrowRight":T=p===k?0:p+1;break;case"Home":T=0;break;case"End":T=k;break;default:return}i.preventDefault(),v(T),C.current[T]?.focus()}let L=[fe.default.createElement(Ro,{source:a,onSaved:u}),fe.default.createElement(or,{source:a,artifactDir:r?.artifactDir,onSaved:u}),fe.default.createElement(sr,{key:o,source:a,taskId:o,task:r,onSaved:u}),fe.default.createElement(ir,{key:o,source:a,taskId:o,task:r,onSaved:u}),fe.default.createElement(dr,{key:o,source:a,taskId:o,task:r,onSaved:u}),fe.default.createElement(pr,{key:o,source:a,taskId:o,task:r,onSaved:u}),Ua[b].key==="task"&&fe.default.createElement(mr,{key:o,source:a,task:r,onSaved:u,onImported:s})];return fe.default.createElement("section",{className:"vf-settings",id:e,"aria-labelledby":`${e}-title`,onKeyDown:i=>{i.key!=="Escape"||i.defaultPrevented||(i.stopPropagation(),l())}},fe.default.createElement("header",{className:"vf-settings-header"},fe.default.createElement("span",{className:"vf-settings-icon"},fe.default.createElement(ft,{size:16})),fe.default.createElement("h2",{id:`${e}-title`},"\u63A7\u5236\u53F0\u8BBE\u7F6E"),fe.default.createElement("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:l},fe.default.createElement(Se,{size:16}))),fe.default.createElement("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B"},Ua.map(({key:i,label:p,Icon:k},T)=>fe.default.createElement("button",{key:i,type:"button",role:"tab",id:`${e}-tab-${i}`,"aria-controls":`${e}-panel-${i}`,"aria-selected":b===T,tabIndex:b===T?0:-1,ref:h=>{C.current[T]=h},onClick:()=>v(T),onKeyDown:h=>c(h,T)},fe.default.createElement(k,{size:14}),p))),fe.default.createElement("div",{className:"vf-settings-content",ref:M},Ua.map(({key:i},p)=>fe.default.createElement("div",{key:i,role:"tabpanel",className:"vf-settings-pane",id:`${e}-panel-${i}`,"aria-labelledby":`${e}-tab-${i}`,hidden:b!==p},L[p]))))}var ae=he(require("react"),1);function fo(e){if(!e)return"";let a=e.title?.replace(/\s+/g," ").trim();if(a)return a;let o=(e.goal||"").replace(/\s+/g," ").trim();if(!o)return"\u672A\u547D\u540D\u4EFB\u52A1";let r=o.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||o,n=r.length>=6?r:o;return n.length<=32?n:`${n.slice(0,31).trimEnd()}\u2026`}function gr(e){return!e||Number.isNaN(Date.parse(e))?"":new Date(e).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function xr({tasks:e,taskId:a,onChange:o,onDelete:r,onOpenImport:n,renderStatus:s,disabled:u=!1}){let[l,x]=(0,ae.useState)(!1),[b,v]=(0,ae.useState)(""),C=(0,ae.useRef)(null),M=(0,ae.useRef)(null),c=(0,ae.useRef)(null),L=(0,ae.useRef)(null),i=(0,ae.useId)(),p=e.find(h=>h.taskId===a),k=e.filter(h=>`${h.title??""} ${h.goal} ${h.taskId}`.toLowerCase().includes(b.trim().toLowerCase())),T=()=>{x(!1),M.current?.focus()};return(0,ae.useEffect)(()=>{if(!l)return;v(""),c.current?.focus();let h=z=>{C.current?.contains(z.target)||x(!1)};return document.addEventListener("pointerdown",h),()=>document.removeEventListener("pointerdown",h)},[l]),(0,ae.useEffect)(()=>{x(!1)},[a,u]),ae.default.createElement("div",{className:"vf-task-switcher",ref:C,onBlur:h=>{h.relatedTarget&&!h.currentTarget.contains(h.relatedTarget)&&x(!1)}},ae.default.createElement("button",{ref:M,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":l,"aria-controls":i,disabled:u||!e.length,title:p?.goal,onClick:()=>x(!l),onKeyDown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),x(!0))}},ae.default.createElement("span",{className:"vf-task-title"},fo(p)||(e.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")),p?.archived&&ae.default.createElement("span",{className:"vf-archive-pill",title:"\u5F52\u6863\u53EA\u8BFB\u4EFB\u52A1"},ae.default.createElement(Oe,{size:10})," \u53EA\u8BFB"),p&&s(p.status),ae.default.createElement(Je,{size:14,className:l?"is-open":""})),l&&ae.default.createElement("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:i,onKeyDown:h=>{if(h.nativeEvent.isComposing)return;if(h.key==="Escape"){h.preventDefault(),h.stopPropagation(),T();return}let z=[...L.current?.querySelectorAll(".vf-task-option")??[]];if(!z.length)return;let m=z.indexOf(document.activeElement);if(h.key==="ArrowDown"||h.key==="ArrowUp"){h.preventDefault();let w=m<0?h.key==="ArrowDown"?0:z.length-1:(m+(h.key==="ArrowDown"?1:-1)+z.length)%z.length;z[w].focus()}else m>=0&&(h.key==="Home"||h.key==="End")&&(h.preventDefault(),z[h.key==="Home"?0:z.length-1].focus())}},ae.default.createElement("div",{className:"vf-task-search"},ae.default.createElement(ka,{size:14}),ae.default.createElement("input",{ref:c,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:b,onChange:h=>v(h.target.value)}),b&&ae.default.createElement("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{v(""),c.current?.focus()}},ae.default.createElement(Se,{size:13})),ae.default.createElement("span",null,k.length," / ",e.length)),ae.default.createElement("div",{ref:L,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868"},k.map(h=>ae.default.createElement("div",{key:h.taskId,className:`vf-task-row ${h.taskId===a?"is-selected":""}`},ae.default.createElement("button",{className:`vf-task-option ${h.taskId===a?"is-selected":""}`,"data-task-id":h.taskId,"aria-current":h.taskId===a?"true":void 0,title:h.goal,onClick:()=>{o(h.taskId),T()}},ae.default.createElement("span",{className:"vf-task-option-heading"},ae.default.createElement("span",null,fo(h)),h.taskId===a&&ae.default.createElement(ca,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})),ae.default.createElement("span",{className:"vf-task-option-meta"},s(h.status),h.archived&&ae.default.createElement("span",{className:"vf-archive-pill"},ae.default.createElement(Oe,{size:9})," \u5F52\u6863\u53EA\u8BFB"),ae.default.createElement("code",{title:h.taskId},h.taskId),gr(h.updatedAt)&&ae.default.createElement("time",{dateTime:h.updatedAt},gr(h.updatedAt)))),ae.default.createElement("button",{className:"vf-task-delete","aria-label":`\u79FB\u5165\u56DE\u6536\u7AD9 ${fo(h)}`,title:"\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4F1A\u4FDD\u7559",onClick:()=>{T(),r(h)}},ae.default.createElement(Qe,{size:14})))),!k.length&&ae.default.createElement("div",{className:"vf-task-no-results",role:"status"},"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID")),n&&ae.default.createElement("div",{className:"vf-task-popover-footer"},ae.default.createElement("button",{type:"button",className:"vf-text-button",onClick:()=>{T(),n()}},ae.default.createElement(Sa,{size:12})," \u5BFC\u5165\u5386\u53F2\u4EFB\u52A1 (ZIP)"))))}var pe=he(require("react"),1);function hr({task:e}){let[a,o]=(0,pe.useState)(!1),r=Oa(e.timeBudget?.maxSeconds),n=Date.parse(e.createdAt??""),s=e.scope,u=!s||Array.isArray(s)&&!s.length;return pe.default.createElement("details",{className:"vf-task-overview",onToggle:l=>o(l.currentTarget.open)},pe.default.createElement("summary",null,"\u6388\u6743\u4E0E\u5B58\u50A8",e.status==="paused_budget"?pe.default.createElement("strong",null,"\u9884\u7B97\u6682\u505C"):e.timeBudget?.maxSeconds===null?pe.default.createElement("strong",null,"\u672C\u8F6E\u672A\u9650\u65F6"):r!==null&&pe.default.createElement("span",null,"\u672C\u8F6E\u4E0A\u9650 ",Lt(r))),a&&pe.default.createElement("dl",{className:"vf-settings-paths"},pe.default.createElement("div",null,pe.default.createElement("dt",null,"\u8BB0\u5F55\u7684\u6388\u6743\u8303\u56F4"),pe.default.createElement("dd",null,u?"\u5F53\u524D\u8BB0\u5F55\u672A\u63D0\u4F9B\u8303\u56F4\uFF0C\u8BF7\u5148\u6838\u5BF9\u6388\u6743\u3002":pe.default.createElement("code",null,typeof s=="string"?s:JSON.stringify(s)))),e.constraints?.length?pe.default.createElement("div",null,pe.default.createElement("dt",null,"\u9650\u5236\u6761\u4EF6"),pe.default.createElement("dd",null,e.constraints.join(" \xB7 "))):null,pe.default.createElement("div",null,pe.default.createElement("dt",null,"\u521B\u5EFA\u65F6\u95F4"),pe.default.createElement("dd",null,Number.isNaN(n)?"\u672A\u77E5":new Date(n).toLocaleString("zh-CN"))),pe.default.createElement("div",null,pe.default.createElement("dt",null,"\u6570\u636E\u4F4D\u7F6E"),pe.default.createElement("dd",null,pe.default.createElement("code",null,e.artifactDir||"\u672A\u63D0\u4F9B"))),e.reason&&e.status!=="running"&&pe.default.createElement("div",null,pe.default.createElement("dt",null,"\u6682\u505C\u6216\u7ED3\u675F\u539F\u56E0"),pe.default.createElement("dd",null,e.reason))))}var te=he(require("react"),1);var Ea=he(require("react"),1),br={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},ls={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function It({finding:e}){let{rating:a,severity:o,estimate:r,verification:n}=e;if(a&&"score"in a)return Ea.default.createElement("span",{className:`vf-severity sev-${o}`,title:a.vector},br[o??""]," \xB7 CVSS 3.1 ",a.score.toFixed(1));if(a&&"exclusion"in a)return Ea.default.createElement("span",{className:"vf-severity sev-neutral"},"\u4E0D\u8BA1 \xB7 ",ls[a.exclusion]??"\u5DF2\u6392\u9664");if(n?.status==="skipped")return Ea.default.createElement("span",{className:"vf-severity sev-neutral",title:r?.vector??n.notes??void 0},r?`\u9884\u4F30 ${r.score.toFixed(1)} \xB7 \u672A\u590D\u6838`:"\u4F4E\u4EF7\u503C \xB7 \u672A\u590D\u6838");if(r)return Ea.default.createElement("span",{className:"vf-severity sev-neutral",title:r.vector},"\u672A\u8BC4\u7EA7 \xB7 \u9884\u4F30 ",r.score.toFixed(1));let s=br[o??""];return Ea.default.createElement("span",{className:"vf-severity sev-neutral"},s?`\u65E7\u8BC4\u7EA7 \xB7 ${s}`:"\u672A\u8BC4\u7EA7")}function Wt(e){let a=e?.verification?.status;return a==="verified"||a==="rejected"||a==="inconclusive"}function is(e){let a=e.split(`
`),o=[],r=0;for(;r<a.length;){let n=a[r],s=r;if(!n.trim()){r++;continue}let u=n.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);if(u){let l=[];for(r++;r<a.length&&a[r]!==u[1];)l.push(a[r++]);r++,o.push(te.default.createElement("pre",{key:s},l.join(`
`)))}else if(n.startsWith("# "))o.push(te.default.createElement("h1",{key:s},n.slice(2))),r++;else if(n.startsWith("## "))o.push(te.default.createElement("h2",{key:s},n.slice(3))),r++;else if(n.startsWith("### "))o.push(te.default.createElement("h3",{key:s},n.slice(4))),r++;else if(n.startsWith("> "))o.push(te.default.createElement("blockquote",{key:s},n.slice(2))),r++;else if(n.startsWith("- ")){let l=[];for(;r<a.length&&a[r].startsWith("- ");)l.push(a[r++].slice(2));o.push(te.default.createElement("ul",{key:s},l.map((x,b)=>te.default.createElement("li",{key:b},x))))}else if(/^\d+\.\s+/.test(n)){let l=[];for(;r<a.length&&/^\d+\.\s+/.test(a[r]);)l.push(a[r++].replace(/^\d+\.\s+/,""));o.push(te.default.createElement("ol",{key:s},l.map((x,b)=>te.default.createElement("li",{key:b},x))))}else o.push(te.default.createElement("p",{key:s},n)),r++}return o}function Lr({source:e,taskId:a,finding:o,kind:r="vulnerability",onChangeKind:n,onClose:s}){let[u,l]=(0,te.useState)(""),[x,b]=(0,te.useState)(""),[v,C]=(0,te.useState)(!0),[M,c]=(0,te.useState)(0),L=o.rating,i=L&&("vector"in L?L.vector:L.exclusion),p=`${o.verification?.status??"unverified"}:${o.verification?.verifiedAt??""}`,k=Wt(o),T=r==="verification"&&k?"verification":"vulnerability",h=(0,te.useRef)(null);(0,te.useEffect)(()=>{let w=document.activeElement;return h.current?.focus(),()=>{w?.isConnected&&w.focus()}},[]),(0,te.useEffect)(()=>{let w=new AbortController,A=!0;return l(""),b(""),C(!0),(T==="verification"?e.verificationReport(a,o.id,w.signal):e.report(a,o.id,w.signal)).then(H=>{A&&l(H)}).catch(H=>{A&&b(H.message)}).finally(()=>{A&&C(!1)}),()=>{A=!1,w.abort()}},[e,a,o.id,T,M,i,p]);let z=()=>{let w=URL.createObjectURL(new Blob([u],{type:"text/markdown;charset=utf-8"})),A=document.createElement("a");A.href=w,A.download=T==="verification"?`${o.id}-verification.md`:`${o.id}.md`,document.body.appendChild(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(w),0)},m=T==="verification"?o.report?.verificationReportPath??`artifacts/verifications/${o.id}.md`:o.report?.path??`${o.id}.md`;return te.default.createElement("section",{className:"vf-report-panel","aria-label":T==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:h,onKeyDown:w=>{w.key==="Escape"&&(w.stopPropagation(),s())}},te.default.createElement("div",{className:"vf-section-heading"},te.default.createElement("span",null,T==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A"," ",te.default.createElement("small",null,T==="verification"?o.verification?.status==="verified"?"Verifier \u72EC\u7ACB\u590D\u73B0\u6B65\u9AA4":o.verification?.status==="rejected"?"Verifier \u672A\u901A\u8FC7\u7406\u7531":"Verifier \u590D\u6D4B\u8BB0\u5F55":`${o.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":o.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":o.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":o.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":""}\u6807\u51C6\u683C\u5F0F`)),te.default.createElement("div",{className:"vf-report-actions"},k&&n&&te.default.createElement("div",{className:"vf-report-switch",role:"tablist","aria-label":"\u5207\u6362\u62A5\u544A\u7C7B\u578B"},te.default.createElement("button",{type:"button",role:"tab","aria-selected":T==="vulnerability",className:T==="vulnerability"?"is-active":"",onClick:()=>n("vulnerability")},"\u6F0F\u6D1E\u62A5\u544A"),te.default.createElement("button",{type:"button",role:"tab","aria-selected":T==="verification",className:T==="verification"?"is-active":"",onClick:()=>n("verification")},"\u9A8C\u8BC1\u62A5\u544A")),te.default.createElement("button",{className:"vf-text-button",disabled:v||!!x||!u,onClick:z},te.default.createElement(va,{size:13})," \u4E0B\u8F7D Markdown"),te.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u62A5\u544A\u9762\u677F",onClick:s},te.default.createElement(Se,{size:15})))),te.default.createElement("p",{className:"vf-report-path",title:m},m),te.default.createElement("p",{className:"vf-context-note"},"\u81EA\u52A8\u751F\u6210\u7684\u5185\u5BB9\u4ECD\u9700\u4EBA\u5DE5\u6838\u5B9E\u3002"),!/^> 漏洞评级：/m.test(u)&&te.default.createElement(It,{finding:o}),e.kind==="demo"&&te.default.createElement("p",{className:"vf-muted"},"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"),v?te.default.createElement("p",{role:"status"},te.default.createElement(ue,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"):x?te.default.createElement("div",{role:"alert"},te.default.createElement("p",null,x),te.default.createElement("button",{className:"vf-text-button",onClick:()=>c(w=>w+1)},"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A")):te.default.createElement("article",{className:"vf-report-content"},is(u)))}var ho={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u590D\u6838",confirmed:"\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7",rejected:"\u81EA\u52A8\u590D\u6838\u672A\u901A\u8FC7",skipped:"\u672A\u81EA\u52A8\u590D\u6838",verified:"\u81EA\u52A8\u590D\u6838\u901A\u8FC7",verifying:"\u81EA\u52A8\u590D\u6838\u4E2D",unverified:"\u672A\u81EA\u52A8\u590D\u6838",inconclusive:"\u7ED3\u8BBA\u4E0D\u786E\u5B9A",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},vo={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:mt},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:pa},fact:{text:"\u4E8B\u5B9E",icon:ga},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:Pe}},wr="vulfinder:findingsSort",ds=new Set(["cvss-desc","cvss-asc","human-first","verified-first","newest","default"]),Ir={critical:9.5,high:7.5,medium:5,low:2.5,info:.1},yr={verified:0,verifying:1,unverified:2,inconclusive:3,rejected:4,skipped:5};function us(){try{let e=window.localStorage?.getItem(wr);if(e&&ds.has(e))return e}catch{}return"cvss-desc"}function Vt(e){return e.rating&&"score"in e.rating&&typeof e.rating.score=="number"?e.rating.score:e.rating&&"exclusion"in e.rating?null:e.estimate&&typeof e.estimate.score=="number"?e.estimate.score:e.severity&&Object.hasOwn(Ir,e.severity)?Ir[e.severity]:null}function kr(e){let a=e.createdAt??e.updatedAt??e.verification?.verifiedAt??"",o=a?Date.parse(a):NaN;return Number.isNaN(o)?0:o}function Cr(e,a){if(a==="default")return[...e];let o=new Map(e.map((n,s)=>[n.id,s])),r=(n,s)=>{let u=Vt(n),l=Vt(s);if(u!==null&&l!==null&&u!==l)return l-u;if(u!==null&&l===null)return-1;if(u===null&&l!==null)return 1;let x=n.rating&&"score"in n.rating?1:0,b=s.rating&&"score"in s.rating?1:0;return x!==b?b-x:(o.get(n.id)??0)-(o.get(s.id)??0)};return[...e].sort((n,s)=>{if(a==="cvss-desc")return r(n,s);if(a==="cvss-asc"){let u=Vt(n),l=Vt(s);return u!==null&&l!==null&&u!==l?u-l:u!==null&&l===null?-1:u===null&&l!==null?1:(o.get(n.id)??0)-(o.get(s.id)??0)}if(a==="human-first"){let u=oo[Re(n).status]??9,l=oo[Re(s).status]??9;return u!==l?u-l:r(n,s)}if(a==="verified-first"){let u=yr[n.verification?.status??"unverified"]??9,l=yr[s.verification?.status??"unverified"]??9;return u!==l?u-l:r(n,s)}if(a==="newest"){let u=kr(n),l=kr(s);return u!==l?l-u:(o.get(s.id)??0)-(o.get(n.id)??0)}return(o.get(n.id)??0)-(o.get(s.id)??0)})}var mo=e=>typeof e=="string"?e:e==null?"":JSON.stringify(e,null,2),go=e=>e.length>26?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e,xo=e=>e&&!Number.isNaN(Date.parse(e))?new Date(e).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function _t({status:e}){return t.default.createElement("span",{className:`vf-badge s-${e}`},t.default.createElement("i",null),ho[e]??e)}function $a({title:e,detail:a}){return t.default.createElement("div",{className:"vf-empty"},t.default.createElement(Ia,{size:28}),t.default.createElement("strong",null,e),t.default.createElement("p",null,a))}function fs(e,a,o){let r=(0,t.useMemo)(()=>new URLSearchParams(window.location.search).get("taskId")??"",[]),[n,s]=(0,t.useState)([]),[u,l]=(0,t.useState)(r),x=(0,t.useRef)(!!r),b=(0,t.useRef)(void 0),v=(0,t.useCallback)(S=>{x.current=!0,l(S)},[]),[C,M]=(0,t.useState)(null),[c,L]=(0,t.useState)(""),[i,p]=(0,t.useState)(""),[k,T]=(0,t.useState)(!0),[h,z]=(0,t.useState)(0),[m,w]=(0,t.useState)(),[A,B]=(0,t.useState)(),H=(0,t.useRef)(new Set),_=(0,t.useCallback)(()=>z(S=>S+1),[]),U=S=>{H.current.add(S),s(N=>N.filter(W=>W.taskId!==S)),l(N=>N===S?n.find(W=>W.taskId!==S)?.taskId??"":N),M(N=>N?.taskId===S?null:N),_()};return(0,t.useEffect)(()=>{if(!o||x.current||!n.length||b.current===o)return;let S=n.find(N=>N.mainSessionId===o);S&&(b.current=o,l(S.taskId))},[o,n]),(0,t.useEffect)(()=>{if(!a)return;let S=!1,N,W=new AbortController,j=async()=>{try{let Q=(await e.tasks(W.signal)).filter(Z=>!H.current.has(Z.taskId));if(S)return;s(Q),B(new Date().toISOString()),l(Z=>{let X=o?Q.find(E=>E.mainSessionId===o):void 0;return!x.current&&X&&b.current!==o?(b.current=o,X.taskId):Q.some(E=>E.taskId===Z)?Z:X?.taskId??Q[0]?.taskId??""}),L(""),Q.length||(M(null),T(!1))}catch(Q){S||(L(Q.message),T(!1))}finally{!S&&e.kind==="live"&&(N=setTimeout(j,5e3))}};return j(),()=>{S=!0,W.abort(),clearTimeout(N)}},[e,a,h,o]),(0,t.useEffect)(()=>{if(M(Q=>Q?.taskId===u?Q:null),T(!!u),w(void 0),p(""),!a||!u)return;let S=!1,N,W=new AbortController,j=async()=>{let Q=2e3;try{let Z=await e.state(u,W.signal);if(S||H.current.has(u))return;(Z.status==="done"||Z.status==="cancelled")&&(Q=15e3),M(Z),w(new Date().toISOString()),p("")}catch(Z){S||p(Z.message)}finally{S||(T(!1),e.kind==="live"&&(N=setTimeout(j,Q)))}};return j(),()=>{S=!0,W.abort(),clearTimeout(N)}},[u,e,a,h]),{tasks:n,taskId:u,setTaskId:v,snapshot:C?.taskId===u?C:null,listSynced:A,listError:c,detailError:i,error:c||i,loading:k,refresh:_,synced:m,setSnapshot:M,forgetTask:U}}function cs({snapshot:e,selected:a,onSelect:o,query:r,filter:n}){let s=(0,t.useMemo)(()=>no(e),[e]),u=(0,t.useMemo)(()=>Jo(a,s.edges),[a,s.edges]),l=(0,t.useRef)(null),x=(0,t.useRef)(null),b=(0,t.useRef)(!1),[v,C]=(0,t.useState)({x:0,y:20,scale:1}),M=(0,t.useId)().replace(/:/g,""),c=(0,t.useCallback)(()=>{let m=l.current?.clientWidth??420,w=l.current?.clientHeight??440,A=Math.max(.65,Math.min(1,(m-48)/400,(w-64)/s.height));C({x:8,y:Math.max(16,(w-s.height*A)/2),scale:A})},[s.height]),L=()=>{let m=s.nodes.find(B=>B.id===a);if(!m||!l.current)return;let{clientWidth:w,clientHeight:A}=l.current;C(B=>({...B,x:w/2-(m.x+168/2)*B.scale,y:A/2-(m.y+92/2)*B.scale}))},i=(0,t.useRef)(c);i.current=()=>{c(),L()},(0,t.useEffect)(()=>{let m=new ResizeObserver(()=>i.current());return l.current&&m.observe(l.current),i.current(),()=>m.disconnect()},[e.taskId]),(0,t.useEffect)(()=>{L()},[a]);let p=()=>{let m=l.current?.clientWidth??420,w=l.current?.clientHeight??440,A=Math.min(1,(m-32)/s.width,(w-64)/s.height);C({x:(m-s.width*A)/2,y:(w-s.height*A)/2,scale:A})},k=(0,t.useCallback)((m,w,A)=>C(B=>{let H=Math.max(.05,Math.min(1.6,B.scale*m));return{scale:H,x:w-(w-B.x)*H/B.scale,y:A-(A-B.y)*H/B.scale}}),[]),T=m=>k(m,(l.current?.clientWidth??420)/2,(l.current?.clientHeight??420)/2);(0,t.useEffect)(()=>{let m=l.current;if(!m)return;let w=A=>{A.preventDefault();let{deltaX:B,deltaY:H,deltaMode:_,shiftKey:U,ctrlKey:S,metaKey:N,clientX:W,clientY:j}=A,Q=m.getBoundingClientRect(),Z=_===1?16:_===2?Q.height:1;if(S||N){let J=Math.max(-400,Math.min(400,(H||B)*Z));k(Math.exp(-J*.002),W-Q.left,j-Q.top);return}let X=(B||(U?0:H))*Z,E=(U?H:0)*Z;C(J=>({...J,x:J.x-X,y:J.y-E}))};return m.addEventListener("wheel",w,{passive:!1}),()=>m.removeEventListener("wheel",w)},[k]);let h=new Map(s.nodes.map(m=>[m.id,m])),z=m=>(!r||`${m.title} ${m.id}`.toLowerCase().includes(r.toLowerCase()))&&(n==="all"||m.status===n||n==="running"&&m.kind==="goal");return t.default.createElement("div",{className:"vf-graph-wrap"},t.default.createElement("div",{className:"vf-graph",ref:l,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:m=>m.preventDefault(),onClickCapture:m=>{b.current&&m.detail!==0&&(m.preventDefault(),m.stopPropagation()),b.current=!1},onPointerDown:m=>{if(m.button!==0)return;m.preventDefault();let w=m.target.closest("button");w?.focus({preventScroll:!0});let A=window.getSelection();A?.anchorNode&&m.currentTarget.contains(A.anchorNode)&&A.removeAllRanges(),b.current=!1,x.current={x:m.clientX,y:m.clientY,ox:v.x,oy:v.y,pointerId:m.pointerId,moved:!1},w||m.currentTarget.setPointerCapture(m.pointerId)},onPointerMove:m=>{let w=x.current;if(!w||w.pointerId!==m.pointerId||!w.moved&&Math.hypot(m.clientX-w.x,m.clientY-w.y)<4)return;w.moved=!0,b.current=!0,m.currentTarget.setPointerCapture(m.pointerId);let A=w.ox+m.clientX-w.x,B=w.oy+m.clientY-w.y;C(H=>({...H,x:A,y:B}))},onPointerUp:()=>{x.current=null},onPointerCancel:()=>{x.current=null},onLostPointerCapture:()=>{x.current=null}},t.default.createElement("div",{className:"vf-stage",style:{width:s.width,height:s.height,transform:`translate(${v.x}px, ${v.y}px) scale(${v.scale})`}},t.default.createElement("svg",{className:"vf-edges",width:s.width,height:s.height,"aria-hidden":"true"},t.default.createElement("defs",null,t.default.createElement("marker",{id:M,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto"},t.default.createElement("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"}))),s.edges.map(m=>{let w=h.get(m.source),A=h.get(m.target),B=w.x+168,H=A.x,_=w.y+92/2,U=A.y+92/2,S=a&&u.has(m.source)&&u.has(m.target),N=A.kind==="finding"&&w.kind==="intent",W=A.kind==="finding"&&w.kind==="fact",j=N&&H-B>100,Q=j?`M${B},${_} C${B+24},${_} ${B+24},14 ${B+48},14 L${H-48},14 C${H-24},14 ${H-24},${U} ${H-3},${U}`:`M${B},${_} C${B+32},${_} ${H-32},${U} ${H-3},${U}`;return t.default.createElement("g",{key:`${m.source}-${m.target}`,"data-source":m.source,"data-target":m.target,className:`${A.kind==="finding"?"vf-finding-edge":""} ${N?"vf-origin-edge":""} ${W?"vf-support-edge":""} ${a&&!S?"dim":""}`},t.default.createElement("path",{className:S?"traced":"",d:Q,markerEnd:`url(#${M})`}),t.default.createElement("text",{x:(B+H)/2,y:j?10:(_+U)/2-7,textAnchor:"middle"},m.label))})),s.nodes.map(m=>{let w=vo[m.kind].icon,A=!z(m)||a&&!u.has(m.id);return t.default.createElement("button",{type:"button",key:m.id,className:`vf-node k-${m.kind} ${m.status==="running"?"is-running":""} ${a===m.id?"is-selected":""} ${A?"is-dim":""}`,style:{left:m.x,top:m.y},onClick:()=>o(m.id),"aria-pressed":a===m.id,title:m.title},t.default.createElement("span",{className:"vf-node-top"},t.default.createElement("span",null,t.default.createElement(w,{size:12}),vo[m.kind].text),t.default.createElement("span",{className:`vf-node-status s-${m.status}`},ho[m.status]??m.status)),t.default.createElement("strong",null,m.title),t.default.createElement("span",{className:"vf-node-bottom"},m.kind==="intent"?`P${m.raw.priority??5} \xB7 ${m.raw.attempts??0} \u6B21\u5C1D\u8BD5`:m.kind==="finding"&&!s.edges.some(B=>B.target===m.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":m.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":m.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":go(m.id),t.default.createElement(_e,{size:11})))}))),t.default.createElement("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E"},t.default.createElement("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"),t.default.createElement("div",{className:"vf-zoom"},t.default.createElement("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>T(1/1.2)},t.default.createElement(La,{size:14})),t.default.createElement("span",null,Math.round(v.scale*100),"%"),t.default.createElement("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>T(1.2)},t.default.createElement(ya,{size:14})),t.default.createElement("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:c},t.default.createElement(ba,{size:13})),t.default.createElement("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:p},t.default.createElement(ma,{size:13}))),!s.nodes.some(z)&&t.default.createElement("div",{className:"vf-graph-no-match"},"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"))}function ps({snapshot:e,nodeId:a,onClose:o,onSelect:r,onReport:n,onVerify:s,verifyingId:u,onSaveHumanReview:l,humanReviewSavingId:x}){let{nodes:b,edges:v}=no(e),C=b.find(p=>p.id===a);if(!C)return null;let M=C.kind==="intent"?C.raw:null,c=C.kind==="finding"?C.raw:null,L=C.kind==="fact"?C.raw:null,i=v.filter(p=>(p.target===a||p.source===a)&&!(c&&p.target===a&&b.find(k=>k.id===p.source)?.kind==="fact"));return t.default.createElement("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5"},t.default.createElement("div",{className:"vf-section-heading"},t.default.createElement("span",null,vo[C.kind].text,"\u8BE6\u60C5"),t.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:o},t.default.createElement(Se,{size:14}))),t.default.createElement("h3",null,C.title),t.default.createElement("div",{className:"vf-detail-meta"},t.default.createElement(_t,{status:C.status}),c&&t.default.createElement(It,{finding:c}),c&&t.default.createElement(ro,{review:Re(c)}),c?.report?.impactCategory&&t.default.createElement("span",{className:"vf-impact-category"},c.report.impactCategory),t.default.createElement("code",null,go(C.id))),M&&t.default.createElement("div",{className:"vf-detail-grid"},t.default.createElement("span",null,"\u4F18\u5148\u7EA7 ",t.default.createElement("b",null,"P",M.priority??5)),t.default.createElement("span",null,"\u6267\u884C\u5C1D\u8BD5 ",t.default.createElement("b",null,M.attempts??0," \u6B21")),t.default.createElement("span",null,"\u6765\u6E90 ",t.default.createElement("b",null,M.origin??"\u672A\u63D0\u4F9B")),t.default.createElement("span",null,"\u66F4\u65B0\u65F6\u95F4 ",t.default.createElement("b",null,xo(M.updatedAt)))),M?.checkpoint?t.default.createElement("div",{className:"vf-detail-text"},t.default.createElement("span",null,"\u6267\u884C\u68C0\u67E5\u70B9"),t.default.createElement("pre",null,mo(M.checkpoint))):null,M?.result?t.default.createElement("div",{className:"vf-detail-text"},t.default.createElement("span",null,"\u6267\u884C\u7ED3\u679C"),t.default.createElement("pre",null,mo(M.result))):null,C.kind==="goal"&&t.default.createElement("div",{className:"vf-detail-text"},t.default.createElement("span",null,"\u6388\u6743\u8303\u56F4"),t.default.createElement("pre",null,mo(e.scope)),e.constraints?.map(p=>t.default.createElement("p",{key:p},p))),C.kind==="finding"&&t.default.createElement("p",{className:"vf-muted"},"\u8BC1\u636E ID\uFF1A",e.findings.find(p=>p.id===C.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"),L&&t.default.createElement("p",{className:"vf-muted"},"\u5173\u8054\u8BC1\u636E\uFF1A",L.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"),c&&t.default.createElement("div",{className:"vf-support-facts"},c.verification?.status==="rejected"&&c.verification.notes&&t.default.createElement("p",{className:"vf-verification-summary is-rejected"},t.default.createElement("b",null,"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"),c.verification.notes),c.verification?.status==="skipped"&&c.verification.notes&&t.default.createElement("p",{className:"vf-verification-summary"},t.default.createElement("b",null,"\u5DF2\u8DF3\u8FC7\u590D\u6838\uFF1A"),c.verification.notes),t.default.createElement("div",{className:"vf-finding-actions"},t.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>n(c.id,"vulnerability")},t.default.createElement(sa,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"),Wt(c)&&t.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>n(c.id,"verification")},t.default.createElement(Pe,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A"),c.verification?.status==="skipped"&&t.default.createElement("button",{className:"vf-text-button vf-report-entry",disabled:!!e.archived||e.status!=="running"||u===c.id,title:e.archived?"\u5F52\u6863\u53EA\u8BFB\u4EFB\u52A1\u4E0D\u53EF\u53D1\u8D77\u590D\u6838":e.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>s(c.id)},u===c.id?t.default.createElement(ue,{size:12,className:"vf-spin"}):t.default.createElement(Pe,{size:13}),u===c.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"),c.verification?.status==="verifying"&&t.default.createElement("span",{className:"vf-muted"},t.default.createElement(ue,{size:11,className:"vf-spin"})," Verifier \u590D\u6D4B\u4E2D\u2026")),t.default.createElement(so,{finding:c,readOnly:!!e.archived,saving:x===c.id,onSave:p=>l(c,p)}),t.default.createElement("div",{className:"vf-section-heading"},"\u652F\u6491\u4E8B\u5B9E ",t.default.createElement("span",null,c.factIds?.length??0," \u6761")),(c.factIds??[]).map(p=>{let k=e.facts.find(T=>T.id===p);return k?t.default.createElement("button",{className:"vf-support-fact",key:p,onClick:()=>r(p)},t.default.createElement(ga,{size:12}),t.default.createElement("span",null,k.summary),t.default.createElement(Ge,{size:12})):t.default.createElement("p",{className:"vf-muted",key:p},"\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",go(p))}),!c.factIds?.length&&t.default.createElement("p",{className:"vf-muted"},"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002")),t.default.createElement("div",{className:"vf-relations"},i.map(p=>{let k=b.find(T=>T.id===(p.source===a?p.target:p.source));return k&&t.default.createElement("button",{key:`${p.source}-${p.target}`,onClick:()=>r(k.id)},t.default.createElement("span",null,p.source===a?p.label:`\u4E0A\u6E38 \xB7 ${p.label}`),t.default.createElement("b",null,k.title),t.default.createElement(Ge,{size:13}))}),!i.length&&!c?.factIds?.length&&t.default.createElement("p",{className:"vf-muted"},"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002")))}function bo({source:e,visible:a=!0,preferredSessionId:o,renderAgentSessions:r}){let{tasks:n,taskId:s,setTaskId:u,snapshot:l,error:x,loading:b,refresh:v,synced:C,setSnapshot:M,listSynced:c,listError:L,detailError:i,forgetTask:p}=fs(e,a,o),[k,T]=(0,t.useState)("chain"),[h,z]=(0,t.useState)(!1),[m,w]=(0,t.useState)(null),[A,B]=(0,t.useState)(!1),[H,_]=(0,t.useState)(""),[U,S]=(0,t.useState)(0),N=(0,t.useCallback)(()=>S(g=>g+1),[]),[W,j]=(0,t.useState)(null),[Q,Z]=(0,t.useState)(!1),[X,E]=(0,t.useState)(""),[J,le]=(0,t.useState)(0),D=(0,t.useCallback)(()=>le(g=>g+1),[]);(0,t.useEffect)(()=>{if(j(xe=>xe?.taskId===s?xe:null),E(""),!a||!s||k!=="timeline"||typeof e.timeline!="function"){Z(!1);return}let g=!1,ne,we=new AbortController,ke=async()=>{Z(!0);try{let xe=await e.timeline(s,we.signal);if(g)return;j(xe),E("")}catch(xe){!g&&!we.signal.aborted&&E(xe.message)}finally{g||(Z(!1),e.kind==="live"&&k==="timeline"&&(ne=setTimeout(ke,l?.status==="running"?5e3:15e3)))}};return ke(),()=>{g=!0,we.abort(),clearTimeout(ne)}},[e,s,a,k,l?.status,J]),(0,t.useEffect)(()=>{if(w(xe=>xe?.taskId===s?xe:null),_(""),!a||!s||typeof e.costs!="function"){B(!1);return}let g=!1,ne,we=new AbortController,ke=async()=>{B(!0);try{let xe=await e.costs(s,we.signal);if(g)return;w(xe),_("")}catch(xe){!g&&!we.signal.aborted&&_(xe.message)}finally{g||(B(!1),e.kind==="live"&&k==="costs"&&(ne=setTimeout(ke,l?.status==="running"?5e3:15e3)))}};return ke(),()=>{g=!0,we.abort(),clearTimeout(ne)}},[e,s,a,k,l?.status,U]);let[re,ie]=(0,t.useState)("graph"),[f,q]=(0,t.useState)("all"),[$,de]=(0,t.useState)(""),[me,ce]=(0,t.useState)(null),[ve,ye]=(0,t.useState)(!1),[se,Ke]=(0,t.useState)("display"),Ee=(0,t.useId)(),ua=(0,t.useRef)(null),Te=g=>{Ke(g),ye(!0)},[$e,Da]=(0,t.useState)(null),Va=(g,ne="vulnerability")=>Da({id:g,kind:ne}),[Xt,Ar]=(0,t.useState)("light"),[Ze,yo]=(0,t.useState)(!1),[aa,kt]=(0,t.useState)(null),Na=(0,t.useRef)(!1),ta=(0,t.useRef)(!1),[_a,We]=(0,t.useState)(null),[Ct,Kt]=(0,t.useState)(null),[Fa,ko]=(0,t.useState)(!1),fa=(0,t.useRef)(!1),[Dr,Zt]=(0,t.useState)(""),[wt,Co]=(0,t.useState)(null),[Ga,wo]=(0,t.useState)(null),[Jt,ja]=(0,t.useState)(null),[Yt,Nr]=(0,t.useState)(()=>us()),[St,Qt]=(0,t.useState)("all"),[Rt,So]=(0,t.useState)(null),[Fr,eo]=(0,t.useState)(null),Pt=(0,t.useRef)(null);(0,t.useEffect)(()=>{if(e.kind!=="live"||!a||!s)return;let g=()=>v();window.addEventListener("focus",g);try{let ne=new BroadcastChannel("dsh-vulfinder:human-review");Pt.current=ne,ne.onmessage=({data:we})=>{we?.taskId===s&&v()}}catch{}return()=>{window.removeEventListener("focus",g),Pt.current?.close(),Pt.current=null}},[e,a,s,v]);let Br=g=>{Nr(g);try{window.localStorage?.setItem(wr,g)}catch{}},Po=async(g,ne)=>{if(!s||Rt||l?.archived)return;let we=e.setFindingHumanReview;if(typeof we=="function"){So(g.id),ja(null);try{let ke=await we(s,g.id,ne);M(xe=>xe?.taskId===s?{...xe,findings:xe.findings.map(V=>V.id===g.id?{...V,humanReview:ke.humanReview,humanVerified:ke.humanVerified,humanVerifiedAt:ke.humanVerifiedAt}:V)}:xe),v(),D(),Pt.current?.postMessage({taskId:s})}catch(ke){ja({taskId:s,error:ke.message})}finally{So(null)}}},To=async g=>{if(!(!l||l.status!=="running"||Ga)){wo(g),ja(null);try{await e.verifyFinding(s,g),v()}catch(ne){ja({taskId:s,error:ne.message})}finally{wo(null)}}},zr=g=>{Zt(""),Kt(g)},Hr=async()=>{if(!Ct||fa.current||Na.current||ta.current)return;let g=Ct.taskId;fa.current=!0,ko(!0),Zt("");try{let ne=await e.deleteTask(g);if(ne.taskId!==g||!ne.deleted)throw new Error("\u672A\u80FD\u786E\u8BA4\u4EFB\u52A1\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u8BF7\u91CD\u8BD5\u3002");Co({path:ne.trashDir}),p(g),Kt(null)}catch(ne){Zt(ne.message),v()}finally{fa.current=!1,ko(!1)}};(0,t.useEffect)(()=>{ce(null),Da(null),eo(null),de(""),q("all"),We(null),ja(null)},[s]);let Mo=g=>{ce(ne=>ne===g?null:g)},qr=l?.intents.filter(g=>g.status==="running").length??0,oa=!!l?.archived,Tt=l?.findings.find(g=>g.id===$e?.id),Mt=_a?.taskId===s&&_a.error||l?.terminationError,ao=l?.status==="done"||l?.status==="cancelled"&&l.terminationStatus==="complete"&&!Mt,Ao=!!(l&&!oa&&l.status==="running"),Do=!!(l&&!oa&&["paused","paused_model","paused_error","paused_budget","paused_env","cancelled","done"].includes(l.status)),Or=async()=>{if(!(!l||!Ao||ta.current||Na.current||fa.current)){ta.current=!0,kt("pause"),We(null);try{let g=await e.pause(s);We({taskId:s,message:g.status==="paused"?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u6062\u590D\u65F6\u5C06\u76F4\u63A5\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),v()}catch(g){We({taskId:s,error:g.message})}finally{ta.current=!1,kt(null)}}},Ur=async()=>{if(!(!l||!Do||ta.current||Na.current||fa.current)){ta.current=!0,kt("resume"),We(null);try{let g=l.status==="done",ne=await e.resume(s);We({taskId:s,message:ne.status==="running"?g?"\u5DF2\u91CD\u65B0\u5F00\u542F\u4EFB\u52A1\u5E76\u590D\u7528\u539F Planner \u4F1A\u8BDD\u7EE7\u7EED\u6316\u6398\u3002":"\u4EFB\u52A1\u5DF2\u6062\u590D\uFF0C\u6B63\u5728\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),v()}catch(g){We({taskId:s,error:g.message})}finally{ta.current=!1,kt(null)}}},No=async()=>{if(!(!l||Na.current||ta.current||fa.current||ao)){Na.current=!0,yo(!0),We(null);try{let g=await e.cancel(s);if(g.taskId!==s||!["cancelled","done"].includes(g.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");We({taskId:s,message:g.status==="cancelled"?e.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),v()}catch(g){We({taskId:s,error:g.message})}finally{Na.current=!1,yo(!1)}}},Er=()=>{ye(!1),ua.current?.focus()};return a?t.default.createElement("div",{className:"vf-console","data-vf-theme":Xt},t.default.createElement("header",{className:"vf-header"},t.default.createElement("div",{className:"vf-brand"},t.default.createElement(Dt,null),t.default.createElement("span",null,"\u6F0F\u6D1E\u63A7\u5236\u53F0")),t.default.createElement("div",{className:"vf-header-actions"},t.default.createElement("span",{className:`vf-connection ${L?"offline":""}`,"aria-live":"polite",title:"\u4EFB\u52A1\u5217\u8868\u8FDE\u63A5\u72B6\u6001"},t.default.createElement("i",null),e.kind==="demo"?"\u6F14\u793A\u6570\u636E":L?"\u8FDE\u63A5\u5F02\u5E38":c?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"),t.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>Ar(Xt==="dark"?"light":"dark")},Xt==="dark"?t.default.createElement(pt,{size:14}):t.default.createElement(nt,{size:14})),t.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let g=l?.taskId??s;g&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(g)}`,`vulfinder-${g}`,"popup=yes,width=1440,height=960")}},t.default.createElement(_e,{size:15})),t.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:()=>{v(),D(),N()}},t.default.createElement(Ne,{size:15,className:b?"vf-spin":""})),t.default.createElement("button",{className:`vf-icon-button ${ve&&se==="task"?"is-active":""}`,"aria-label":"\u4EFB\u52A1\u5F52\u6863\u4E0E\u5BFC\u5165\u5BFC\u51FA",title:"\u4EFB\u52A1\u5F52\u6863\u4E0E\u5BFC\u5165\u5BFC\u51FA (ZIP)",onClick:()=>{ve&&se==="task"?ye(!1):Te("task")}},t.default.createElement(Be,{size:15})),t.default.createElement("button",{ref:ua,className:`vf-icon-button ${ve&&se!=="task"?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":ve,"aria-controls":ve?Ee:void 0,onClick:()=>{ve?ye(!1):Te("display")}},t.default.createElement(wa,{size:15})))),t.default.createElement("div",{className:"vf-body"},t.default.createElement("section",{className:"vf-task"},t.default.createElement(xr,{tasks:n,taskId:s,onChange:u,onDelete:zr,onOpenImport:()=>Te("task"),disabled:Ze||Fa||aa!==null,renderStatus:g=>t.default.createElement(_t,{status:g})}),Ao&&t.default.createElement("button",{className:"vf-lifecycle-button is-pause","aria-label":"\u6682\u505C\u4EFB\u52A1",title:"\u6682\u505C\u5F53\u524D\u4EFB\u52A1\uFF0C\u4FDD\u7559\u9776\u573A\u5BB9\u5668\u53CA\u6240\u6709\u672A\u5B8C\u6210\u4F1A\u8BDD\u4EE5\u4FBF\u540E\u7EED\u65E0\u7F1D\u6062\u590D",disabled:!l||Ze||Fa||aa!==null,onClick:Or},aa==="pause"?t.default.createElement(ue,{size:13,className:"vf-spin"}):t.default.createElement(it,{size:12}),aa==="pause"?"\u6682\u505C\u4E2D":"\u6682\u505C"),Do&&t.default.createElement("button",{className:"vf-lifecycle-button is-resume","aria-label":l?.status==="done"?"\u7EE7\u7EED\u6316\u6398":"\u6062\u590D\u4EFB\u52A1",title:"\u76F4\u63A5\u590D\u7528\u539F\u6765\u7684 Planner \u4F1A\u8BDD\u548C\u672A\u6267\u884C\u5B8C\u6BD5\u7684 Worker \u4F1A\u8BDD\u7EE7\u7EED\u8FD0\u884C",disabled:!l||Ze||Fa||aa!==null,onClick:Ur},aa==="resume"?t.default.createElement(ue,{size:13,className:"vf-spin"}):t.default.createElement(dt,{size:12}),aa==="resume"?"\u6062\u590D\u4E2D":l?.status==="done"?"\u7EE7\u7EED":"\u6062\u590D"),!oa&&t.default.createElement("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!l||Ze||Fa||aa!==null||ao,onClick:No},Ze?t.default.createElement(ue,{size:13,className:"vf-spin"}):t.default.createElement(ct,{size:12}),Ze?"\u7EC8\u6B62\u4E2D":ao&&l?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":Mt?"\u91CD\u8BD5\u7EC8\u6B62":"\u7EC8\u6B62")),oa&&t.default.createElement("div",{className:"vf-archived-banner",role:"status"},t.default.createElement("span",null,t.default.createElement(Oe,{size:13}),t.default.createElement("b",null,"\u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F"),"\u4EC5\u652F\u6301\u6D4F\u89C8\u3001\u67E5\u770B\u62A5\u544A\u4E0E\u5BFC\u51FA ZIP\uFF0C\u5DF2\u9501\u5B9A\u4EFB\u52A1\u6267\u884C\u4E0E\u4EBA\u5DE5\u5BA1\u6838\u4FEE\u6539\u3002"),t.default.createElement("button",{type:"button",onClick:()=>Te("task")},"\u7BA1\u7406\u5F52\u6863")),l&&t.default.createElement(hr,{key:l.taskId,task:l}),wt&&t.default.createElement("div",{className:"vf-retention-notice"},t.default.createElement("div",null,t.default.createElement("span",{role:"status"},e.kind==="demo"?"\u5DF2\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u78C1\u76D8\u672A\u6539\u52A8\u3002":"\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4FDD\u7559\u5728\u78C1\u76D8\u4E0A\u3002"),wt.path&&t.default.createElement("details",{key:wt.path},t.default.createElement("summary",null,"\u67E5\u770B\u5B58\u653E\u4F4D\u7F6E"),t.default.createElement("code",null,wt.path))),t.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u56DE\u6536\u63D0\u793A",onClick:()=>Co(null)},t.default.createElement(Se,{size:14}))),Ze&&t.default.createElement("p",{className:"vf-termination-feedback",role:"status"},"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"),Mt&&!Ze?t.default.createElement("div",{className:"vf-alert",role:"alert"},t.default.createElement(Xe,{size:14}),t.default.createElement("span",null,t.default.createElement("b",null,"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"),Mt),t.default.createElement("button",{onClick:No,disabled:Ze||Fa},"\u91CD\u8BD5\u7EC8\u6B62")):_a?.taskId===s&&_a.message&&t.default.createElement("p",{className:"vf-termination-feedback",role:"status"},_a.message),x&&t.default.createElement("div",{role:"alert",className:"vf-alert"},t.default.createElement(Xe,{size:15}),t.default.createElement("span",null,t.default.createElement("b",null,L?"\u4EFB\u52A1\u5217\u8868\u540C\u6B65\u5931\u8D25":"\u4EFB\u52A1\u8BE6\u60C5\u540C\u6B65\u5931\u8D25"),x,l&&i?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""),t.default.createElement("button",{onClick:v},"\u91CD\u8BD5")),ve&&t.default.createElement(vr,{id:Ee,source:e,taskId:s,task:l,initialTab:se,onImported:g=>{u(g),ye(!1),v()},onSaved:()=>{v(),D()},onClose:Er}),t.default.createElement("div",{className:"vf-metrics"},t.default.createElement("div",null,t.default.createElement("span",null,t.default.createElement(pa,{size:13}),"\u63A2\u7D22\u4E2D"),t.default.createElement("strong",null,qr.toString().padStart(2,"0"))),t.default.createElement("div",null,t.default.createElement("span",null,t.default.createElement(ga,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"),t.default.createElement("strong",null,(l?.totals?.facts??l?.facts.length??0).toString().padStart(2,"0"))),t.default.createElement("div",{className:"vf-metric-findings"},t.default.createElement("span",null,t.default.createElement(Pe,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"),t.default.createElement("strong",null,(l?.findings.length??0).toString().padStart(2,"0"),t.default.createElement("small",null,l?.findings.filter(g=>g.status==="confirmed"&&g.severity!=="not_counted"&&g.verification?.status!=="skipped").length??0," ","\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7")))),t.default.createElement("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE"},[{id:"chain",label:"\u610F\u56FE\u94FE",icon:Ia,count:l?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:Pe,count:l?.findings.length},{id:"timeline",label:"\u65F6\u95F4\u7EBF",icon:He},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:De},{id:"costs",label:"\u8D39\u7528",icon:qe,badge:m&&m.taskId===s&&m.totals.cost>0?ge(m.totals.cost,m.symbol):void 0}].map(g=>t.default.createElement("button",{key:g.id,onClick:()=>{T(g.id),g.id==="sessions"&&z(!0)},"aria-current":k===g.id?"page":void 0,className:k===g.id?"is-active":""},t.default.createElement(g.icon,{size:14}),g.label,g.count!=null&&t.default.createElement("span",null,g.count),"badge"in g&&g.badge&&t.default.createElement("span",{className:"vf-tab-cost-badge"},g.badge)))),h&&t.default.createElement("div",{className:"vf-sessions-panel",hidden:k!=="sessions","aria-label":"Agent\u4F1A\u8BDD"},r?r(a&&k==="sessions",l,b&&!!s&&!l):t.default.createElement($a,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})),k==="sessions"?null:k==="costs"?t.default.createElement(Vo,{report:m?.taskId===s?m:null,loading:A,error:H,onRefresh:N}):k==="timeline"?t.default.createElement(Xo,{report:W?.taskId===s?W:null,loading:Q,error:X,onRefresh:D,onJumpFinding:g=>{Qt("all"),eo(g),T("findings")},onJumpIntent:g=>{ce(g),T("chain"),ie("graph")}}):b&&!l?t.default.createElement("div",{className:"vf-empty",role:"status"},t.default.createElement(ue,{className:"vf-spin",size:24}),t.default.createElement("p",null,"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026")):l?t.default.createElement(t.default.Fragment,null,k==="chain"&&t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"vf-chain-toolbar"},t.default.createElement("div",{className:"vf-mode"},t.default.createElement("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":re==="graph",className:re==="graph"?"is-active":"",onClick:()=>ie("graph")},t.default.createElement(Ia,{size:14})),t.default.createElement("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":re==="list",className:re==="list"?"is-active":"",onClick:()=>ie("list")},t.default.createElement(ha,{size:14}))),t.default.createElement("label",{className:"vf-search"},t.default.createElement(ka,{size:13}),t.default.createElement("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:$,onChange:g=>de(g.target.value)}),$&&t.default.createElement("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>de("")},t.default.createElement(Se,{size:12}))),t.default.createElement("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:f,onChange:g=>q(g.target.value)},t.default.createElement("option",{value:"all"},"\u5168\u90E8\u72B6\u6001"),t.default.createElement("option",{value:"running"},"\u8FDB\u884C\u4E2D"),t.default.createElement("option",{value:"done"},"\u5DF2\u5B8C\u6210"),t.default.createElement("option",{value:"pending"},"\u5F85\u6267\u884C"),t.default.createElement("option",{value:"failed"},"\u5931\u8D25"),t.default.createElement("option",{value:"cancelled"},"\u5DF2\u7EC8\u6B62"))),l.intents.length===0&&l.facts.length===0&&l.findings.length===0?t.default.createElement($a,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):re==="graph"?t.default.createElement(cs,{snapshot:l,selected:me,onSelect:Mo,query:$,filter:f}):t.default.createElement("div",{className:"vf-intent-list"},l.intents.filter(g=>(f==="all"||g.status===f)&&`${g.summary} ${g.id}`.toLowerCase().includes($.toLowerCase())).map((g,ne)=>t.default.createElement("button",{key:g.id,className:`vf-intent-row ${me===g.id?"is-selected":""}`,onClick:()=>Mo(g.id)},t.default.createElement("span",{className:`vf-step s-${g.status}`},g.status==="done"?t.default.createElement(ca,{size:13}):String(ne+1).padStart(2,"0")),t.default.createElement("span",null,t.default.createElement("strong",null,g.summary),t.default.createElement("small",null,g.parentIds?.length?`\u4F9D\u636E ${g.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",g.priority??5)),t.default.createElement(_t,{status:g.status}))),!l.intents.some(g=>(f==="all"||g.status===f)&&`${g.summary} ${g.id}`.toLowerCase().includes($.toLowerCase()))&&t.default.createElement($a,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})),t.default.createElement("div",{className:"vf-legend"},t.default.createElement("span",null,t.default.createElement("i",{className:"intent"}),"\u610F\u56FE"),t.default.createElement("span",null,t.default.createElement("i",{className:"fact"}),"\u4E8B\u5B9E"),t.default.createElement("span",null,t.default.createElement("i",{className:"finding"}),"\u53D1\u73B0"),t.default.createElement("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF"},"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90")),me&&t.default.createElement(ps,{snapshot:l,nodeId:me,onClose:()=>ce(null),onSelect:ce,onReport:Va,onVerify:To,verifyingId:Ga,onSaveHumanReview:Po,humanReviewSavingId:Rt})),k==="findings"&&(()=>{let g=new Map;for(let V of l.findings){let ra=Re(V).status;g.set(ra,(g.get(ra)??0)+1)}let ne=V=>St==="all"?!0:Re(V).status===St,we=Cr(l.findings.filter(V=>V.verification?.status!=="skipped"&&ne(V)),Yt),ke=Cr(l.findings.filter(V=>V.verification?.status==="skipped"&&ne(V)),Yt),xe=V=>{let ra=V.verification?.status==="skipped",Ve=Re(V),Xa=Fr===V.id,$r=Ve.status==="confirmed"||Ve.status==="fixed"||Ve.status==="submitted";return t.default.createElement("article",{className:`vf-finding-card${ra?" is-skipped":""}${$r?" is-human-verified":""}${Ve.status==="false_positive"?" is-false-positive":""}`,key:V.id},t.default.createElement("div",null,t.default.createElement("span",{className:"vf-finding-tags"},t.default.createElement(It,{finding:V}),V.report?.impactCategory&&t.default.createElement("span",{className:"vf-impact-category"},V.report.impactCategory),t.default.createElement(ro,{review:Ve})),t.default.createElement(_t,{status:V.verification?.status??V.status})),t.default.createElement("h3",null,V.title),Ve.note&&!Xa&&t.default.createElement("p",{className:"vf-hr-note-preview"},t.default.createElement(la,{size:12}),t.default.createElement("span",null,t.default.createElement("b",null,"\u4EBA\u5DE5\u5907\u6CE8\uFF1A"),Ve.note)),V.verification?.status==="rejected"&&V.verification.notes&&t.default.createElement("p",{className:"vf-verification-summary is-rejected"},t.default.createElement("b",null,"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"),V.verification.notes),ra&&V.verification?.notes&&t.default.createElement("p",{className:"vf-verification-summary"},t.default.createElement("b",null,"\u8DF3\u8FC7\u8BF4\u660E\uFF1A"),V.verification.notes),t.default.createElement("p",null,t.default.createElement(sa,{size:13}),V.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E",Ve.reviewedAt&&t.default.createElement("span",{className:"vf-hr-inline-time"},"\xB7 \u5BA1\u6838\u4E8E ",new Date(Ve.reviewedAt).toLocaleString("zh-CN"))),t.default.createElement("div",{className:"vf-finding-actions"},t.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>Va(V.id,"vulnerability")},t.default.createElement(sa,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",V.report?.origin==="worker"?t.default.createElement("small",null,"Worker \u64B0\u5199"):V.report?.origin==="legacy-template"?t.default.createElement("small",null,"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"):V.report?.missingFields.length?t.default.createElement("small",null,"\u5F85\u8865\u5145 ",V.report.missingFields.length," \u9879"):null),Wt(V)&&t.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>Va(V.id,"verification")},t.default.createElement(Pe,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A",t.default.createElement("small",null,V.verification?.status==="verified"?"\u542B\u590D\u73B0\u6B65\u9AA4":V.verification?.status==="rejected"?"\u542B\u672A\u901A\u8FC7\u7406\u7531":"\u590D\u6D4B\u53D7\u963B")),ra&&t.default.createElement("button",{className:"vf-text-button vf-report-entry",disabled:oa||l.status!=="running"||Ga===V.id,title:oa?"\u5F52\u6863\u53EA\u8BFB\u4EFB\u52A1\u4E0D\u53EF\u53D1\u8D77\u590D\u6838":l.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>To(V.id)},Ga===V.id?t.default.createElement(ue,{size:12,className:"vf-spin"}):t.default.createElement(Pe,{size:13}),Ga===V.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"),V.verification?.status==="verifying"&&t.default.createElement("span",{className:"vf-muted vf-verifying-pill"},t.default.createElement(ue,{size:11,className:"vf-spin"})," \u590D\u6D4B\u8BC4\u7EA7\u4E2D\u2026"),t.default.createElement("button",{type:"button",className:`vf-human-verify-btn${Ve.status!=="pending"?" is-verified":""}${Xa?" is-open":""}`,"aria-expanded":Xa,onClick:()=>eo(Ba=>Ba===V.id?null:V.id)},t.default.createElement(la,{size:12}),Xa?"\u6536\u8D77\u4EBA\u5DE5\u5BA1\u6838":oa?"\u67E5\u770B\u5BA1\u6838\u8BB0\u5F55":"\u4EBA\u5DE5\u5BA1\u6838"),t.default.createElement("button",{className:"vf-text-button",onClick:()=>{ce(V.id),T("chain"),ie("graph")}},"\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",t.default.createElement(_e,{size:13}))),Xa&&t.default.createElement(so,{finding:V,readOnly:oa,saving:Rt===V.id,onSave:Ba=>Po(V,Ba)}),t.default.createElement("details",null,t.default.createElement("summary",null,"\u8BC1\u636E\u7D22\u5F15"),V.evidenceIds?.map(Ba=>t.default.createElement("code",{key:Ba},Ba)),t.default.createElement("p",{className:"vf-muted"},"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002")))};return t.default.createElement("div",{className:"vf-findings"},t.default.createElement(Zo,{findings:l.findings}),t.default.createElement("div",{className:"vf-findings-toolbar"},t.default.createElement("div",{className:"vf-findings-filters",role:"group","aria-label":"\u4EBA\u5DE5\u5BA1\u6838\u72B6\u6001\u7B5B\u9009"},t.default.createElement("button",{type:"button",className:St==="all"?"is-active":"",onClick:()=>Qt("all")},"\u5168\u90E8 (",l.findings.length,")"),Ht.map(V=>{let ra=g.get(V.value)??0;return t.default.createElement("button",{key:V.value,type:"button",className:St===V.value?"is-active":"",title:V.description,onClick:()=>Qt(V.value)},V.shortLabel," (",ra,")")})),t.default.createElement("div",{className:"vf-findings-toolbar-right"},t.default.createElement("span",{className:"vf-findings-evidence-count"},l.totals?.evidence??0," \u4EFD\u8BC1\u636E"),t.default.createElement("label",{className:"vf-findings-sort"},t.default.createElement(Ja,{size:12}),t.default.createElement("select",{"aria-label":"\u6F0F\u6D1E\u53D1\u73B0\u6392\u5E8F\u65B9\u5F0F",value:Yt,onChange:V=>Br(V.target.value)},t.default.createElement("option",{value:"cvss-desc"},"CVSS \u8BC4\u5206\u4ECE\u9AD8\u5230\u4F4E"),t.default.createElement("option",{value:"cvss-asc"},"CVSS \u8BC4\u5206\u4ECE\u4F4E\u5230\u9AD8"),t.default.createElement("option",{value:"human-first"},"\u4EBA\u5DE5\u5BA1\u6838\u72B6\u6001\u4F18\u5148"),t.default.createElement("option",{value:"verified-first"},"\u81EA\u52A8\u590D\u6838\u72B6\u6001\u4F18\u5148"),t.default.createElement("option",{value:"newest"},"\u6700\u65B0\u53D1\u73B0\u4F18\u5148"),t.default.createElement("option",{value:"default"},"\u9ED8\u8BA4\u53D1\u73B0\u987A\u5E8F"))))),Jt?.taskId===s&&Jt.error&&t.default.createElement("div",{className:"vf-alert",role:"alert"},t.default.createElement(Xe,{size:14}),t.default.createElement("span",null,t.default.createElement("b",null,"\u64CD\u4F5C\u5931\u8D25"),Jt.error)),!l.findings.length&&t.default.createElement($a,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"\u7CFB\u7EDF\u8F93\u51FA\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002\u81EA\u52A8\u590D\u6838\u7684\u7ED3\u8BBA\u4ECD\u9700\u4EBA\u5DE5\u5224\u65AD\u3002"}),l.findings.length>0&&!we.length&&!ke.length&&t.default.createElement($a,{title:"\u5F53\u524D\u5BA1\u6838\u72B6\u6001\u4E0B\u6682\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"\u53EF\u5728\u53D1\u73B0\u5361\u7247\u70B9\u51FB\u300C\u4EBA\u5DE5\u5BA1\u6838\u300D\u66F4\u65B0\u5BA1\u6838\u72B6\u6001\uFF0C\u6216\u5207\u6362\u5230\u300C\u5168\u90E8\u300D\u67E5\u770B\u6240\u6709\u8BB0\u5F55\u3002"}),l.findings.length>0&&!we.length&&ke.length>0&&t.default.createElement("p",{className:"vf-muted vf-skipped-empty-note"},"\u4EE5\u4E0B ",ke.length," \u6761\u672A\u81EA\u52A8\u590D\u6838\u7684\u8BB0\u5F55\u5DF2\u9ED8\u8BA4\u6298\u53E0\u3002"),we.map(xe),ke.length>0&&t.default.createElement("details",{className:"vf-skipped-group"},t.default.createElement("summary",null,"\u672A\u81EA\u52A8\u590D\u6838\uFF08",ke.length," \u6761 \xB7 \u4F4E\u4EF7\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF09"),t.default.createElement("div",{className:"vf-skipped-list"},ke.map(xe))))})(),t.default.createElement("details",{className:"vf-agents"},t.default.createElement("summary",{className:"vf-section-heading"},t.default.createElement("span",null,t.default.createElement(De,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",t.default.createElement("b",null,l.activeAgents?.length??0)),t.default.createElement("span",{className:"vf-muted"},l.environment&&l.environment.status!=="idle"?`Docker: ${l.environment.status==="ready"?l.environment.endpoints?.[0]??"\u5C31\u7EEA":ho[l.environment.status]??l.environment.status} \xB7 `:"","Workers"," ",l.activeAgents?.filter(g=>g.role==="worker").length??0," ","/ ",l.workerLimit===null?"\u221E":l.workerLimit??3)),t.default.createElement("div",{className:"vf-agent-items"},l.activeAgents?.map(g=>t.default.createElement("button",{key:g.key,disabled:!g.intentId,title:g.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":g.role==="verifier"?l.findings.find(ne=>ne.id===g.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":g.intentId?l.intents.find(ne=>ne.id===g.intentId)?.summary??g.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{g.intentId&&(ce(g.intentId),T("chain"))}},t.default.createElement("span",{className:`vf-agent-icon ${g.role}`},g.role==="planner"?t.default.createElement(da,{size:13}):g.role==="builder"?t.default.createElement(De,{size:13}):g.role==="verifier"?t.default.createElement(Pe,{size:13}):t.default.createElement(pa,{size:13})),t.default.createElement("span",null,t.default.createElement("strong",null,g.label||g.role),t.default.createElement("small",null,g.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":g.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":g.role==="verifier"?l.findings.find(ne=>ne.id===g.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":l.intents.find(ne=>ne.id===g.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE")),t.default.createElement("span",{className:"vf-live-dot"}))),!l.activeAgents?.length&&t.default.createElement("p",{className:"vf-muted"},"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent")))):t.default.createElement($a,{title:x?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:x?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})),Tt&&$e&&t.default.createElement(Lr,{key:`${s}:${Tt.id}`,source:e,taskId:s,finding:Tt,kind:$e.kind,onChangeKind:g=>Da({id:Tt.id,kind:g}),onClose:()=>Da(null)}),Ct&&t.default.createElement(Uo,{task:Ct,demo:e.kind==="demo",busy:Fa,error:Dr,onConfirm:Hr,onClose:()=>{fa.current||Kt(null)}}),t.default.createElement("footer",{className:"vf-footer"},t.default.createElement("span",null,t.default.createElement("span",{className:`vf-live-dot ${x?"offline":""}`}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":x?"\u540C\u6B65\u4E2D\u65AD":s?C?`\u8BE6\u60C5\u540C\u6B65 ${xo(C)}`:"\u6B63\u5728\u8BFB\u53D6\u8BE6\u60C5":c?`\u6682\u65E0\u4EFB\u52A1 \xB7 \u5217\u8868\u540C\u6B65 ${xo(c)}`:"\u6B63\u5728\u8BFB\u53D6\u5217\u8868"),t.default.createElement("span",null,l?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",t.default.createElement(sa,{size:11})))):null}async function Aa(e,a){let o=await fetch(e,{signal:a,cache:"no-store"}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);return r}var Gt={kind:"live",async models(e){return Aa("/vulfinder/api/models",e)},async configureRoleModels(e,a){let o=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},roleModels:a,saveDefault:!0})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);if(!r||typeof r.defaultRoleModels!="object"||typeof r.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return r},async configureVerifyThreshold(e,a){let o=await fetch("/vulfinder/api/verify-threshold",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},verifyMinScore:a,saveDefault:!0})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);if(!r||typeof r.verifyMinScore!="number")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u590D\u6838\u9608\u503C\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return r},async configureRuntimePolicy(e,a){let o=await fetch("/vulfinder/api/runtime-policy",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},runtimePolicy:a,saveDefault:!0})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);if(!r||typeof r.runtimePolicy!="object"||r.runtimePolicy===null)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u8FD0\u884C\u7B56\u7565\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return r},async configurePlacement(e){let a=await fetch("/vulfinder/api/placement",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({consolePlacement:e})}),o=await a.json();if(!a.ok)throw new Error(o.error||`HTTP ${a.status}`);if(!o||typeof o.consolePlacement!="string")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u663E\u793A\u4F4D\u7F6E\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return{consolePlacement:be.set(o.consolePlacement)}},async verifyFinding(e,a){let o=await fetch("/vulfinder/api/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);return r},async setFindingHumanReview(e,a,o){let r=await fetch("/vulfinder/api/finding-human-review",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a,...o})}),n=await r.json();if(!r.ok)throw new Error(n.error||`HTTP ${r.status}`);return n},async setFindingHumanVerified(e,a,o){let r=await fetch("/vulfinder/api/finding-human-verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a,verified:o})}),n=await r.json();if(!r.ok)throw new Error(n.error||`HTTP ${r.status}`);return n},timeline(e,a){return Aa(`/vulfinder/api/timeline?taskId=${encodeURIComponent(e)}`,a)},checkArchive(e,a,o){let r=new URLSearchParams({taskId:e,mode:a});return Aa(`/vulfinder/api/archive/check?${r}`,o)},exportArchiveUrl(e,a){return`/vulfinder/api/archive/export?${new URLSearchParams({taskId:e,mode:a})}`},async importArchive(e,a={}){let o=new URLSearchParams({readOnly:a.readOnly===!1?"0":"1",conflict:a.conflict==="reject"?"reject":"rename"}),r=await fetch(`/vulfinder/api/archive/import?${o}`,{method:"POST",headers:{"content-type":"application/zip"},body:e}),n=await r.json();if(!r.ok)throw new Error(n.error||`HTTP ${r.status}`);return n},async setTaskArchived(e,a){let o=await fetch("/vulfinder/api/archive/toggle",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,archived:a})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);return r},async configureWorkers(e,a){let o=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},workerLimit:a,saveDefault:!0})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);if(!Object.hasOwn(r,"defaultWorkerLimit")||r.defaultWorkerLimit!==a||r.workerLimit!==a)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return r},async pause(e){let a=await fetch("/vulfinder/api/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),o=await a.json();if(!a.ok)throw new Error(o.error||`HTTP ${a.status}`);return o},async resume(e,a){let o=await fetch("/vulfinder/api/resume",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,...a?{hint:a}:{}})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);return r},async cancel(e){let a=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),o=await a.json();if(!a.ok)throw new Error(o.error||`HTTP ${a.status}`);return o},async deleteTask(e){let a=await fetch("/vulfinder/api/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),o=await a.json();if(!a.ok)throw new Error(o.error||`HTTP ${a.status}`);return o},async report(e,a,o){let r=new URLSearchParams({taskId:e,findingId:a}),n=await fetch(`/vulfinder/api/report?${r}`,{signal:o,cache:"no-store"});if(!n.ok){let s=await n.json();throw new Error(s.error||`HTTP ${n.status}`)}return n.text()},async verificationReport(e,a,o){let r=new URLSearchParams({taskId:e,findingId:a}),n=await fetch(`/vulfinder/api/verification-report?${r}`,{signal:o,cache:"no-store"});if(!n.ok){let s=await n.json();throw new Error(s.error||`HTTP ${n.status}`)}return n.text()},async tasks(e){return(await Aa("/vulfinder/api/tasks",e)).tasks??[]},state(e,a){return Aa(`/vulfinder/api/state?taskId=${encodeURIComponent(e)}`,a)},costs(e,a){return Aa(`/vulfinder/api/costs?taskId=${encodeURIComponent(e)}`,a)},settings(e){return Aa("/vulfinder/api/settings",e)},async storageUsage(e,a){let o=await fetch("/vulfinder/api/storage-usage?index="+e,{headers:{"X-Storage-Summary":"1"},signal:a,cache:"no-store"});if(!o.headers.get("content-type")?.includes("application/json"))throw new Error("\u5F53\u524D\u670D\u52A1\u672A\u63D0\u4F9B\u5B58\u50A8\u7EDF\u8BA1\u3002");let r=await o.json();if(!o.ok)throw new Error(r.error||"\u6682\u65F6\u65E0\u6CD5\u7EDF\u8BA1\u5B58\u50A8\u7528\u91CF\u3002");return r},async emptyTrash(e,a){let o=await fetch("/vulfinder/api/storage-empty-trash",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({index:e,expectedRoot:a})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);return r},async clearStorageCache(e,a){let o=await fetch("/vulfinder/api/storage-clear-cache",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({index:e,expectedRoot:a})}),r=await o.json();if(!o.ok)throw new Error(r.error||`HTTP ${o.status}`);return r},async migrateStorageRoot(e,a,o,r=!0){let n=await fetch("/vulfinder/api/storage-migrate-root",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({index:e,expectedRoot:a,expectedTarget:o,removeSourceTrash:r})}),s=await n.json();if(!n.ok)throw new Error(s.error||`HTTP ${n.status}`);return s},async saveSettings(e){let a=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:e})}),o=await a.json();if(!a.ok)throw new Error(o.error||`HTTP ${a.status}`);return o}};var K=he(require("react"),1),ms={byId:{},phase:"pending",projectionsBySession:{}},Sr=()=>{};function vs(e){if(!e)return[];let a=[],o=r=>{let n=typeof r=="string"?r.trim():"";n&&!a.includes(n)&&a.push(n)};o(e.mainSessionId),o(e.plannerSessionId);for(let r of e.activeAgents??[])o(r.sessionId);for(let r of e.intents??[])o(r.workerSessionId);return a}function Pr(e,a){let o=new Set,r=e[a];if(!r)return a;let n;for(;r?.origin==="subagent"&&r.parentId&&!o.has(r.id);)o.add(r.id),n=r,r=e[r.parentId];return n?e[n.parentId]?.id??n.parentId??a:r?.id??a}function gs(e,a,o){if(e.length===0)return{rootId:null,knownInHost:!1};if(!o)return{rootId:e[0],knownInHost:!0};let r=a.byId??{},n=a.projectionsBySession??{};for(let s of e)if(r[s])return{rootId:Pr(r,s),knownInHost:!0};for(let s of e)for(let[u,l]of Object.entries(n)){let x=l?.values?.subagentCatalog;if(Array.isArray(x)&&x.some(b=>b?.id===s))return{rootId:Pr(r,u),knownInHost:!0}}return{rootId:e[0],knownInHost:!1}}function xs(e){return e.length>24?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e}function Lo({service:e,hostProps:a,active:o,task:r,taskLoading:n=!1}){let s=(0,K.useCallback)(S=>e.subscribe?.(S)??Sr,[e]),u=(0,K.useCallback)(()=>e.getTab?.("subagent"),[e]),l=(0,K.useSyncExternalStore)(s,u,u),x=a.ctx??void 0,b=(()=>{if(x){if(typeof x.get=="function"){let S=x.get("sessions");if(S!==void 0)return S;if(!Object.prototype.hasOwnProperty.call(x,"sessions"))return}try{return x.sessions}catch{return}}})(),v=!!(b?.list&&typeof b.list.subscribe=="function"&&typeof b.list.getSnapshot=="function"),C=(0,K.useCallback)(S=>v?b.list.subscribe(S):Sr,[v,b]),M=(0,K.useCallback)(()=>v?b.list.getSnapshot():ms,[v,b]),c=(0,K.useSyncExternalStore)(C,M,M),L=(0,K.useMemo)(()=>vs(r),[r]),{rootId:i,knownInHost:p}=(0,K.useMemo)(()=>gs(L,c,v),[L,c,v]),[k,T]=(0,K.useState)(null),h=(0,K.useRef)(null);(0,K.useEffect)(()=>{if(!o||!r||L.length===0||p||!v||h.current===r.taskId||k===r.taskId)return;if(typeof b?.refresh!="function"){T(r.taskId);return}h.current=r.taskId;let S=!1;return Promise.resolve(b.refresh()).catch(()=>{}).finally(()=>{S||T(r.taskId)}),()=>{S=!0}},[o,r,L.length,p,v,b,k]);let z=(0,K.useRef)(new Set);(0,K.useEffect)(()=>{z.current.clear()},[i,r?.taskId]),(0,K.useEffect)(()=>{if(!o||!i||v&&!p)return;let S=b?.refreshProjections??b?.refreshSubagents;if(typeof S!="function")return;let N=c.projectionsBySession??{},W=c.byId??{},j=new Set,Q=(E,J=!1)=>{if(!E||z.current.has(E)||W[E]?.formatStatus==="migration-required")return;let le=N[E];le?.state==="ready"||le?.state==="loading"||le?.state==="migration-required"||le?.state==="error"||!J&&Array.isArray(le?.values?.subagentCatalog)||j.add(E)};Q(i,!0),r?.plannerSessionId&&Q(r.plannerSessionId,!0);let Z=[i],X=new Set;for(;Z.length>0;){let E=Z.shift();if(X.has(E))continue;X.add(E),Q(E);let J=N[E]?.values?.subagentCatalog;if(Array.isArray(J))for(let le of J)!le?.id||le.mode==="external"||X.has(le.id)||Z.push(le.id)}for(let E of j)z.current.add(E),Promise.resolve(S.call(b,E)).catch(()=>{})},[o,i,p,v,b,c,r?.plannerSessionId]);let m=r?i:a.scope?.sessionId??null,w=m?c.byId?.[m]:void 0,A=(0,K.useMemo)(()=>{if(!m)return;let S=typeof r?.taskDir=="string"&&r.taskDir?r.taskDir:void 0;return{...a.scope,sessionId:m,cwd:w?.cwd??S??a.scope?.cwd}},[m,a.scope,w?.cwd,r?.taskDir]),B=(0,K.useMemo)(()=>x?.get?.("uiWorkspace")??void 0,[x]),H=!!(m&&(typeof B?.openSession=="function"||typeof b?.open=="function")),_=(0,K.useCallback)(()=>{if(m)try{if(typeof B?.openSession=="function"){B.openSession(m);return}b?.open?.(m)}catch{}},[m,B,b]);if(!l?.component)return K.default.createElement("div",{className:"vf-empty"},K.default.createElement("strong",null,"\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u5C1A\u672A\u5C31\u7EEA"),K.default.createElement("p",null,"\u8BF7\u786E\u8BA4 Harness \u7684 Better Sidebar \u5DF2\u52A0\u8F7D\u201C\u4EFB\u52A1\u7BA1\u7406\u201D\u529F\u80FD\u3002"));if(!a.ctx||!a.store)return K.default.createElement("div",{className:"vf-empty"},K.default.createElement("strong",null,"\u5F53\u524D\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5C1A\u672A\u5C31\u7EEA"),K.default.createElement("p",null,"Agent\u4F1A\u8BDD\u9700\u8981\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u5B58\u50A8\u4E0A\u4E0B\u6587\u3002"));if(n&&!r)return K.default.createElement("div",{className:"vf-empty",role:"status"},K.default.createElement("strong",null,"\u6B63\u5728\u52A0\u8F7D\u6240\u9009\u4EFB\u52A1\u7684\u4F1A\u8BDD\u4FE1\u606F\u2026"),K.default.createElement("p",null,"\u540C\u6B65\u4EFB\u52A1\u8BE6\u60C5\u540E\u5C06\u81EA\u52A8\u5207\u6362\u5230\u5BF9\u5E94\u7684 Agent \u4F1A\u8BDD\u6811\u3002"));if(r&&L.length===0)return K.default.createElement("div",{className:"vf-empty"},K.default.createElement("strong",null,"\u8BE5\u4EFB\u52A1\u672A\u5173\u8054 Harness Agent \u4F1A\u8BDD"),K.default.createElement("p",null,"\u6B64\u4EFB\u52A1\u672A\u8BB0\u5F55\u5BBF\u4E3B\u4F1A\u8BDD ID\uFF08\u53EF\u80FD\u7531\u72EC\u7ACB CLI \u6A21\u5F0F\u8FD0\u884C\uFF0C\u6216\u5728\u521B\u5EFA\u5B50\u4EE3\u7406\u524D\u5DF2\u7ED3\u675F\uFF09\u3002"));if(r&&v&&!p&&c.phase==="ready"&&k===r.taskId&&r.status!=="running")return K.default.createElement("div",{className:"vf-empty"},K.default.createElement("strong",null,"\u672A\u5728\u5F53\u524D Harness \u4E2D\u627E\u5230\u8BE5\u4EFB\u52A1\u7684\u4F1A\u8BDD\u8BB0\u5F55"),K.default.createElement("p",null,"\u5173\u8054\u4F1A\u8BDD\uFF08",xs(L[0]),"\uFF09\u53EF\u80FD\u5DF2\u88AB\u6E05\u7406\uFF0C\u6216\u4FDD\u5B58\u5728\u5176\u4ED6 DSH \u4F1A\u8BDD\u76EE\u5F55\u4E2D\u3002"));if(!A?.sessionId)return K.default.createElement("div",{className:"vf-empty"},K.default.createElement("strong",null,"\u5F53\u524D\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5C1A\u672A\u5C31\u7EEA"),K.default.createElement("p",null,"\u8BF7\u5728\u4E0A\u65B9\u9009\u62E9\u4EFB\u52A1\uFF0C\u6216\u5728 Harness \u5BF9\u8BDD\u7A97\u53E3\u4E2D\u6253\u5F00\u6F0F\u6D1E\u63A7\u5236\u53F0\u3002"));let U=!!(a.scope?.sessionId&&A.sessionId!==a.scope.sessionId);return K.default.createElement(K.default.Fragment,null,K.default.createElement("div",{className:"vf-context-note vf-session-context-bar"},K.default.createElement("span",null,r?U?`\u5F53\u524D\u5C55\u793A\u6240\u9009\u4EFB\u52A1\u5173\u8054\u7684\u5386\u53F2\u4F1A\u8BDD${w?.displayTitle?`\u300C${w.displayTitle}\u300D`:""} \xB7 \u70B9\u51FB\u8282\u70B9\u53EF\u5728\u53F3\u4FA7\u67E5\u770B\u5B50\u4EE3\u7406\u5BF9\u8BDD`:"\u5F53\u524D\u5C55\u793A\u6240\u9009\u4EFB\u52A1\u5173\u8054\u7684 Agent \u4F1A\u8BDD\u6811 \xB7 \u5207\u6362\u4E0A\u65B9\u4EFB\u52A1\u4F1A\u81EA\u52A8\u5207\u6362\u6B64\u5904\u4F1A\u8BDD":"\u5F53\u524D\u5C1A\u672A\u9009\u62E9\u4EFB\u52A1\uFF0C\u6B63\u5728\u663E\u793A\u5F53\u524D Harness \u5BF9\u8BDD\u7684 Agent \u4F1A\u8BDD\u6811\u3002"),U&&H&&K.default.createElement("button",{type:"button",className:"vf-context-action",onClick:_,title:"\u5728\u5DE6\u4FA7\u4E3B\u7A97\u53E3\u4E2D\u6253\u5F00\u8BE5\u4EFB\u52A1\u5BF9\u5E94\u7684\u539F\u59CB\u4E3B\u5BF9\u8BDD"},"\u6253\u5F00\u5BF9\u5E94\u4E3B\u5BF9\u8BDD")),K.default.createElement("div",{className:"vf-native-surface"},K.default.createElement(l.component,{key:A.sessionId,...a,scope:A,visible:o,...U?{onSubagentJump:void 0}:{}})))}var Io=`.vf-console {
  --vf-bg: #101713;
  --vf-panel: #141d18;
  --vf-raised: #1b2620;
  --vf-text: #e0e9e2;
  --vf-muted: #8d9d92;
  --vf-line: #2a372f;
  --vf-accent: #b4e3bd;
  --vf-green: #8bd5a2;
  --vf-amber: #e8bf77;
  --vf-red: #ef9c97;
  --vf-input: #111a15;
  --vf-edge: #586d5d;
  --vf-planner: #b9acdb;
  --vf-shadow: #0000000c;
  --vf-overlay-shadow: #0003;
  color-scheme: dark;
  color: var(--vf-text);
  background: var(--vf-bg);
  font:
    12px/1.5 Inter,
    "Segoe UI",
    "Microsoft YaHei",
    sans-serif;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  isolation: isolate;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
.vf-console *:not(.vf-native-surface *) {
  box-sizing: border-box;
}
.vf-console button:not(.vf-native-surface *),
.vf-console input:not(.vf-native-surface *),
.vf-console select:not(.vf-native-surface *) {
  font: inherit;
}
.vf-console button:not(.vf-native-surface *),
.vf-console select:not(.vf-native-surface *) {
  cursor: pointer;
}
.vf-console button:not(.vf-native-surface *) {
  color: inherit;
}
.vf-console button:not(.vf-native-surface *):disabled {
  cursor: default;
  opacity: 0.65;
}
.vf-console button:not(.vf-native-surface *):focus-visible,
.vf-console input:not(.vf-native-surface *):focus-visible,
.vf-console select:not(.vf-native-surface *):focus-visible,
.vf-console summary:not(.vf-native-surface *):focus-visible {
  outline: 2px solid var(--vf-accent);
  outline-offset: 3px;
}
.vf-console button:not(.vf-native-surface *) {
  border: 0;
  background: none;
}
.vf-console svg:not(.vf-native-surface *) {
  flex-shrink: 0;
}
.vf-console h3:not(.vf-native-surface *),
.vf-console p:not(.vf-native-surface *) {
  margin: 0;
}
.vf-console code:not(.vf-native-surface *),
.vf-console pre:not(.vf-native-surface *) {
  font-family: "Cascadia Code", Consolas, monospace;
}
.vf-console button:not(.vf-native-surface *),
.vf-console input:not(.vf-native-surface *),
.vf-console select:not(.vf-native-surface *) {
  -webkit-tap-highlight-color: transparent;
}
.vf-console :not(.vf-native-surface *)::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
.vf-console :not(.vf-native-surface *)::-webkit-scrollbar-thumb {
  background: var(--vf-line);
  border-radius: 6px;
}
.vf-console :not(.vf-native-surface *)::selection {
  background: var(--vf-accent);
  color: #fff;
}
.vf-console[data-vf-theme="light"] {
  --vf-bg: #ffffff;
  --vf-panel: #ffffff;
  --vf-raised: #f3f5f8;
  --vf-text: #30343b;
  --vf-muted: #737c89;
  --vf-line: #e6e9ee;
  --vf-accent: #4d78dd;
  --vf-green: #2e8662;
  --vf-amber: #a3721e;
  --vf-red: #c05b59;
  --vf-input: #fafbfc;
  --vf-edge: #b5bfcd;
  --vf-planner: #8064a9;
  --vf-shadow: #1e365009;
  --vf-overlay-shadow: #23395812;
  color-scheme: light;
}

.vf-header {
  height: 70px;
  min-height: 70px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--vf-line);
  gap: 12px;
}
.vf-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.vf-brand-icon {
  width: 33px;
  height: 36px;
  display: grid;
  place-items: center;
  color: var(--vf-accent);
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
  border-radius: 10px;
}
.vf-brand > span {
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 2px;
  line-height: 1.35;
}
.vf-brand small {
  font-size: 10px;
  font-weight: 400;
  color: var(--vf-muted);
  letter-spacing: 2px;
  display: block;
  margin-top: 4px;
}
.vf-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.vf-connection {
  color: var(--vf-muted);
  font-size: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.vf-connection i,
.vf-live-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--vf-green);
  flex-shrink: 0;
}
.vf-connection.offline i,
.vf-live-dot.offline {
  background: var(--vf-red);
}
.vf-icon-button {
  width: 25px;
  height: 27px;
  display: inline-grid;
  place-items: center;
  border-radius: 5px;
  color: var(--vf-muted) !important;
}
.vf-icon-button:hover,
.vf-icon-button.is-active {
  background: var(--vf-raised);
  color: var(--vf-text) !important;
}
.vf-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overflow-x: hidden;
}
.vf-task {
  padding: 22px 22px 17px;
}
.vf-task-switcher {
  position: relative;
  min-width: 0;
}
.vf-console button.vf-task-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  min-height: 34px;
  padding: 6px 8px;
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  background: var(--vf-panel);
  text-align: left;
}
.vf-console .vf-task-trigger:hover,
.vf-console .vf-task-trigger[aria-expanded="true"] {
  border-color: color-mix(in srgb, var(--vf-accent) 40%, var(--vf-line));
  background: var(--vf-raised);
}
.vf-task-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 500;
}
.vf-task-trigger > svg {
  flex-shrink: 0;
  color: var(--vf-muted);
  transition: transform .15s;
}
.vf-task-trigger > svg.is-open { transform: rotate(180deg); }
.vf-task-popover {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  right: 0;
  z-index: 7;
  overflow: hidden;
  border: 1px solid var(--vf-line);
  border-radius: 8px;
  background: var(--vf-panel);
  box-shadow: 0 8px 28px var(--vf-overlay-shadow);
}
.vf-task-search {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 10px;
  border-bottom: 1px solid var(--vf-line);
  color: var(--vf-muted);
}
.vf-console .vf-task-search input {
  min-width: 0;
  flex: 1;
  width: 0;
  padding: 2px 0;
  border: 0;
  outline-offset: 2px;
  background: transparent;
  color: var(--vf-text);
  font-size: 12px;
}
.vf-task-search > span { font-size: 10px; white-space: nowrap; }
.vf-task-search:focus-within { box-shadow: inset 0 -1px 0 var(--vf-accent); }
.vf-console .vf-task-search input:focus-visible { outline: none; }
.vf-console .vf-task-search button { display: flex; padding: 2px; }
.vf-task-options {
  max-height: min(360px, 48vh);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px;
}
.vf-console .vf-task-option {
  display: block;
  width: 100%;
  border-radius: 5px;
  padding: 9px 8px;
  text-align: left;
}
.vf-task-row { display: flex; align-items: center; border-radius: 5px; }
.vf-task-row + .vf-task-row { margin-top: 2px; }
.vf-task-row.is-selected { background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel)); }
.vf-task-row .vf-task-option { flex: 1; min-width: 0; width: 0; }
.vf-console .vf-task-delete { display: flex; flex-shrink: 0; padding: 8px; margin-right: 2px; color: var(--vf-muted); border-radius: 5px; }
.vf-console .vf-task-delete:hover { color: var(--vf-red); background: color-mix(in srgb, var(--vf-red) 7%, var(--vf-panel)); }
.vf-console .vf-dialog-backdrop { position: absolute; inset: 0; z-index: 15; display: flex; align-items: center; justify-content: center; padding: 14px; background: #17203338; }
.vf-delete-dialog { width: min(360px, 100%); min-width: 0; padding: 18px; border: 1px solid var(--vf-line); border-radius: 10px; background: var(--vf-panel); box-shadow: 0 10px 35px var(--vf-overlay-shadow); }
.vf-delete-dialog h3 { margin: 0 0 10px; font-size: 14px; }
.vf-delete-dialog p { margin: 8px 0; color: var(--vf-muted); font-size: 12px; line-height: 1.7; overflow-wrap: anywhere; }
.vf-delete-dialog .vf-delete-task-name { color: var(--vf-text); font-weight: 500; max-height: 100px; overflow: auto; }
.vf-delete-dialog .vf-delete-error { color: var(--vf-red); max-height: 130px; overflow: auto; }
.vf-dialog-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px; }
.vf-console .vf-dialog-actions button { display: flex; align-items: center; gap: 5px; padding: 7px 10px; border: 1px solid var(--vf-line); border-radius: 6px; }
.vf-console .vf-dialog-actions .vf-danger-button { color: var(--vf-red); border-color: color-mix(in srgb, var(--vf-red) 30%, var(--vf-line)); }
.vf-console .vf-task-option:hover,
.vf-console .vf-task-option:focus-visible { background: var(--vf-raised); }
.vf-console .vf-task-option.is-selected {
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
}
.vf-task-option-heading { display: flex; align-items: flex-start; gap: 8px; }
.vf-task-option-heading > span {
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: 1.6;
}
.vf-task-option-heading > svg { flex-shrink: 0; color: var(--vf-accent); margin-top: 3px; }
.vf-task-option-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  color: var(--vf-muted);
}
.vf-console .vf-task-option-meta code {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 10px;
}
.vf-task-option-meta time { flex-shrink: 0; font-size: 10px; }
.vf-task-no-results { padding: 22px 10px; text-align: center; color: var(--vf-muted); font-size: 12px; }
.vf-eyebrow {
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--vf-muted);
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
.vf-eyebrow > span {
  font:
    10px Consolas,
    monospace;
  letter-spacing: 1px;
}
.vf-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--vf-muted);
  font-size: 10px;
  border-radius: 4px;
  padding: 2px 6px;
  background: color-mix(in srgb, currentColor 9%, transparent);
  white-space: nowrap;
  flex-shrink: 0;
  line-height: 1.5;
}
.vf-badge i {
  height: 4px;
  width: 4px;
  border-radius: 50%;
  background: currentColor;
}
.vf-badge.s-running,
.vf-node-status.s-running,
.vf-step.s-running {
  color: var(--vf-green);
}
.vf-badge.s-suspected,
.vf-badge.s-paused_model,
.vf-badge.s-paused_budget,
.vf-badge.s-paused,
.vf-step.s-paused {
  color: var(--vf-amber);
}
.vf-badge.s-failed,
.vf-badge.s-rejected {
  color: var(--vf-red);
}
.vf-badge.s-done,
.vf-badge.s-confirmed,
.vf-badge.s-active {
  color: var(--vf-green);
}
.vf-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr 1.2fr;
  padding: 2px 22px 20px;
  gap: 12px;
}
.vf-metrics > div {
  padding: 12px 0 0;
  border-top: 1px solid var(--vf-line);
}
.vf-metrics > div > span {
  color: var(--vf-muted);
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
}
.vf-metrics strong {
  font-family: Consolas, monospace;
  font-size: 24px;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 5px;
  line-height: 1.3;
}
.vf-metric-findings strong {
  color: var(--vf-amber);
}
.vf-metrics small {
  font-size: 9px;
  color: var(--vf-muted);
  font-family: inherit;
  font-weight: 400;
}
.vf-tabs {
  display: flex;
  gap: 22px;
  padding: 0 22px;
  border-bottom: 1px solid var(--vf-line);
}
.vf-tabs button {
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
  padding: 0 0 12px;
  color: var(--vf-muted);
  font-size: 11px;
}
.vf-tabs button.is-active {
  color: var(--vf-accent);
}
.vf-tabs button.is-active:after {
  content: "";
  position: absolute;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  left: 0;
  right: 0;
  background: var(--vf-accent);
}
.vf-tabs button > span {
  font:
    9px Consolas,
    monospace;
  background: var(--vf-raised);
  border-radius: 4px;
  padding: 0 4px;
  min-width: 16px;
  line-height: 16px;
  text-align: center;
  color: var(--vf-muted);
}
.vf-chain-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
}
.vf-mode {
  display: flex;
  border: 1px solid var(--vf-line);
  padding: 2px;
  border-radius: 5px;
  flex-shrink: 0;
  gap: 2px;
}
.vf-mode button {
  width: 24px;
  height: 23px;
  display: grid;
  place-items: center;
  border-radius: 3px;
  color: var(--vf-muted);
}
.vf-mode button.is-active {
  background: var(--vf-raised);
  color: var(--vf-accent);
}
.vf-search {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
  color: var(--vf-muted);
}
.vf-search input {
  border: 0;
  background: transparent;
  width: 100%;
  min-width: 0;
  padding: 5px 0;
  color: var(--vf-text);
  font-size: 10px;
  outline-offset: 1px;
}
.vf-search input::placeholder {
  color: var(--vf-muted);
}
.vf-search button {
  padding: 2px;
  color: var(--vf-muted);
  display: grid;
  place-items: center;
}
.vf-filter {
  color: var(--vf-muted);
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  border-radius: 4px;
  padding: 4px 2px 4px 6px;
  font-size: 10px !important;
  max-width: 96px;
}
.vf-graph-wrap {
  position: relative;
  border-top: 1px solid var(--vf-line);
  border-bottom: 1px solid var(--vf-line);
  background-color: var(--vf-input);
}
.vf-graph {
  height: 440px;
  overflow: hidden;
  position: relative;
  background-image: radial-gradient(var(--vf-line) 0.75px, transparent 0.75px);
  background-size: 16px 16px;
  touch-action: none;
  cursor: grab;
}
.vf-graph:active {
  cursor: grabbing;
}
.vf-graph,
.vf-graph * {
  -webkit-user-select: none;
  user-select: none;
}
.vf-stage {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  will-change: transform;
}
.vf-edges {
  position: absolute;
  left: 0;
  top: 0;
  overflow: visible;
  pointer-events: none;
}
.vf-edges path {
  stroke: var(--vf-edge);
  stroke-width: 1.2;
  fill: none;
}
.vf-edges text {
  fill: var(--vf-muted);
  font-size: 9px;
  paint-order: stroke;
  stroke: var(--vf-input);
  stroke-width: 4px;
  stroke-linejoin: round;
}
.vf-edges .traced {
  stroke: var(--vf-accent);
  stroke-width: 2;
}
.vf-edges .vf-finding-edge path {
  stroke: var(--vf-red);
}
.vf-edges .vf-finding-edge text {
  fill: var(--vf-red);
}
.vf-edges .vf-origin-edge path {
  stroke: var(--vf-edge);
  stroke-dasharray: 4 3;
}
.vf-edges .vf-origin-edge text {
  fill: var(--vf-muted);
}
.vf-edges .vf-origin-edge path.traced {
  stroke: var(--vf-accent);
}
.vf-edges .vf-support-edge path {
  stroke-width: 1.6;
}
.vf-edges .vf-support-edge path.traced {
  stroke-width: 2.2;
}
.vf-support-facts {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--vf-line);
}
.vf-support-facts > p {
  margin-top: 7px;
}
.vf-support-fact {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
  padding: 7px 0 !important;
  font-size: 10px !important;
}
.vf-support-fact > span {
  flex: 1;
}
.vf-support-fact:hover {
  color: var(--vf-accent);
}
.vf-edges .dim {
  opacity: 0.15;
}
.vf-node {
  position: absolute;
  width: 168px;
  height: 92px;
  text-align: left;
  background: var(--vf-panel) !important;
  border: 1px solid var(--vf-line) !important;
  border-radius: 7px;
  padding: 9px 10px !important;
  transition:
    border-color 0.2s,
    opacity 0.2s,
    box-shadow 0.2s;
  box-shadow: 0 2px 6px var(--vf-shadow);
  display: flex;
  flex-direction: column;
  z-index: 1;
}
.vf-node:hover {
  border-color: var(--vf-muted) !important;
}
.vf-node.is-selected {
  border-color: var(--vf-accent) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--vf-accent) 10%, transparent);
}
.vf-node.is-running {
  border-color: color-mix(
    in srgb,
    var(--vf-green) 45%,
    var(--vf-line)
  ) !important;
}
.vf-node.k-goal {
  border-style: dashed !important;
  background: var(--vf-raised) !important;
}
.vf-node.k-fact {
  background: color-mix(
    in srgb,
    var(--vf-panel) 97%,
    var(--vf-amber)
  ) !important;
}
.vf-node.k-finding {
  border-color: color-mix(
    in srgb,
    var(--vf-red) 40%,
    var(--vf-line)
  ) !important;
}
.vf-node.is-dim {
  opacity: 0.22;
}
.vf-node-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  margin-bottom: 6px;
  color: var(--vf-muted);
}
.vf-node-top > span:first-child {
  display: flex;
  align-items: center;
  gap: 5px;
}
.vf-node.k-intent .vf-node-top > span:first-child {
  color: var(--vf-accent);
}
.vf-node.k-fact .vf-node-top > span:first-child {
  color: var(--vf-amber);
}
.vf-node.k-finding .vf-node-top > span:first-child {
  color: var(--vf-red);
}
.vf-node-status {
  font-size: 8px;
}
.vf-node strong {
  font-size: 12px;
  line-height: 1.5;
  font-weight: 500;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.vf-node-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--vf-muted);
  font-size: 8px;
  margin-top: auto;
  padding-top: 4px;
  letter-spacing: 0.2px;
}
.vf-map-hint {
  position: absolute;
  left: 15px;
  bottom: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--vf-muted);
  font-size: 9px;
  pointer-events: none;
  background: var(--vf-input);
  padding: 4px;
  border-radius: 4px;
}
.vf-zoom {
  position: absolute;
  right: 14px;
  bottom: 13px;
  display: flex;
  align-items: center;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 5px;
  box-shadow: 0 2px 8px var(--vf-shadow);
  height: 29px;
  gap: 1px;
}
.vf-zoom button {
  display: grid;
  place-items: center;
  width: 27px;
  height: 25px;
  color: var(--vf-muted);
}
.vf-zoom button:hover {
  color: var(--vf-accent);
  background: var(--vf-raised);
}
.vf-zoom > span {
  font:
    9px Consolas,
    monospace;
  color: var(--vf-muted);
  min-width: 30px;
  text-align: center;
}
.vf-zoom button:last-child {
  border-left: 1px solid var(--vf-line);
  margin-left: 2px;
}
.vf-graph-no-match {
  position: absolute;
  left: 50%;
  top: 35%;
  transform: translateX(-50%);
  padding: 10px 15px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 6px;
  white-space: nowrap;
  color: var(--vf-muted);
}
.vf-legend {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 11px 21px;
  color: var(--vf-muted);
  font-size: 9px;
}
.vf-legend > span {
  display: flex;
  align-items: center;
  gap: 5px;
}
.vf-legend i {
  width: 5px;
  height: 5px;
  border: 1px solid var(--vf-accent);
  border-radius: 1px;
}
.vf-legend i.fact {
  border-color: var(--vf-amber);
  border-radius: 50%;
}
.vf-legend i.finding {
  border-color: var(--vf-red);
  transform: rotate(45deg);
}
.vf-legend-tip {
  margin-left: auto;
  font-size: 9px;
  opacity: 0.75;
}
.vf-section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--vf-text);
  font-size: 10px;
  gap: 8px;
}
.vf-section-heading > span {
  display: flex;
  align-items: center;
  gap: 7px;
}
.vf-section-heading b {
  font:
    9px Consolas,
    monospace;
  color: var(--vf-muted);
  background: var(--vf-raised);
  padding: 0 4px;
  border-radius: 3px;
}
.vf-agents {
  margin: 2px 20px 17px;
  padding-top: 16px;
  border-top: 1px solid var(--vf-line);
}
.vf-agent-items {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.vf-agent-items > button {
  display: flex;
  align-items: center;
  gap: 9px;
  text-align: left;
  padding: 7px 0;
  opacity: 1 !important;
}
.vf-agent-items > button:hover:not(:disabled) {
  background: var(--vf-raised);
  border-radius: 5px;
}
.vf-agent-icon {
  width: 27px;
  height: 27px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  display: grid;
  place-items: center;
  color: var(--vf-green);
  background: var(--vf-panel);
}
.vf-agent-icon.planner {
  color: var(--vf-planner);
}
.vf-agent-items > button > span:nth-child(2) {
  flex: 1;
  min-width: 0;
}
.vf-agent-items strong {
  display: block;
  font:
    10px Consolas,
    monospace;
  font-weight: 500;
}
.vf-agent-items small {
  display: block;
  font-size: 9px;
  color: var(--vf-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 2px;
}
.vf-agent-items .vf-live-dot {
  margin-right: 3px;
}
.vf-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 20px;
  border-top: 1px solid var(--vf-line);
  font-size: 9px;
  color: var(--vf-muted);
  gap: 10px;
  min-height: 36px;
  background: var(--vf-bg);
}
.vf-footer > span {
  display: flex;
  align-items: center;
  gap: 6px;
}
.vf-footer .vf-live-dot {
  width: 4px;
  height: 4px;
}
.vf-detail {
  margin: 3px 20px 16px;
  background: var(--vf-panel);
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  padding: 12px;
}
.vf-detail h3 {
  font-size: 12px;
  font-weight: 500;
  margin: 8px 0;
}
.vf-detail-meta {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
.vf-detail-meta code {
  font-size: 9px;
  color: var(--vf-muted);
  overflow-wrap: anywhere;
}
.vf-detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin: 14px 0;
  color: var(--vf-muted);
  font-size: 10px;
}
.vf-detail-grid b {
  font-weight: 400;
  color: var(--vf-text);
  margin-left: 8px;
}
.vf-callout {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  background: color-mix(in srgb, var(--vf-amber) 7%, transparent);
  color: var(--vf-amber);
  padding: 10px;
  border-radius: 5px;
  font-size: 10px;
  overflow-wrap: anywhere;
}
.vf-reason {
  margin: 0 20px 16px;
}
.vf-detail-text {
  font-size: 10px;
  margin-top: 12px;
  overflow-wrap: anywhere;
}
.vf-detail-text > span {
  color: var(--vf-muted);
}
.vf-detail-text pre {
  white-space: pre-wrap;
  word-break: break-word;
  margin: 7px 0;
  padding: 9px;
  background: var(--vf-bg);
  border-radius: 4px;
  font-size: 10px;
  max-height: 160px;
  overflow: auto;
}
.vf-detail-text p {
  margin-top: 4px;
}
.vf-relations {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
}
.vf-relations button {
  display: flex;
  align-items: center;
  gap: 6px;
  text-align: left;
  font-size: 10px;
  padding: 7px 0;
  border-top: 1px solid var(--vf-line);
}
.vf-relations button > span {
  font-size: 8px;
  color: var(--vf-muted);
  flex-shrink: 0;
}
.vf-relations b {
  font-weight: 400;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}
.vf-relations button:hover {
  color: var(--vf-accent);
}
.vf-muted {
  color: var(--vf-muted) !important;
  font-size: 10px;
}
.vf-intent-list {
  padding: 0 20px;
  min-height: 250px;
}
.vf-intent-row {
  display: flex;
  align-items: center;
  gap: 9px;
  text-align: left;
  width: 100%;
  padding: 14px 0 !important;
  border-bottom: 1px solid var(--vf-line) !important;
}
.vf-intent-row.is-selected {
  background: var(--vf-raised);
}
.vf-step {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  font:
    10px Consolas,
    monospace;
  color: var(--vf-muted);
  flex-shrink: 0;
}
.vf-intent-row > span:nth-child(2) {
  flex: 1;
  min-width: 0;
}
.vf-intent-row strong {
  font-size: 11px;
  font-weight: 400;
  display: block;
}
.vf-intent-row small {
  font-size: 9px;
  color: var(--vf-muted);
  display: block;
  margin-top: 4px;
}
.vf-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 260px;
  padding: 35px 25px;
  color: var(--vf-muted);
  text-align: center;
}
.vf-empty > svg {
  opacity: 0.5;
}
.vf-empty strong {
  font-size: 12px;
  font-weight: 500;
  color: var(--vf-text);
}
.vf-empty p {
  font-size: 10px;
  line-height: 1.8;
  max-width: 260px;
}
.vf-alert {
  margin: 0 20px 16px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 7%, transparent);
  padding: 10px;
  border-radius: 5px;
  font-size: 10px;
  overflow-wrap: anywhere;
}
.vf-alert span {
  flex: 1;
  min-width: 0;
}
.vf-alert b {
  display: block;
  font-weight: 500;
  margin-bottom: 3px;
}
.vf-alert button {
  color: var(--vf-red);
  white-space: nowrap;
  text-decoration: underline;
}
.vf-text-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px !important;
  color: var(--vf-accent) !important;
  padding: 0;
}
.vf-text-button:hover {
  text-decoration: underline;
}
.vf-findings,
.vf-activity {
  padding: 18px 20px 6px;
  min-height: 290px;
}
.vf-list-heading {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--vf-muted);
  margin-bottom: 15px;
}
.vf-finding-card {
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 7px;
  padding: 14px;
  margin-bottom: 12px;
}
.vf-finding-card > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.vf-severity {
  font-size: 9px;
  color: var(--vf-amber);
  border: 1px solid color-mix(in srgb, var(--vf-amber) 30%, transparent);
  border-radius: 3px;
  padding: 1px 5px;
}
.vf-severity.sev-critical {
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 16%, transparent);
  border-color: color-mix(in srgb, var(--vf-red) 55%, transparent);
  font-weight: 600;
}
.vf-severity.sev-high {
  color: var(--vf-red);
  border-color: color-mix(in srgb, var(--vf-red) 32%, transparent);
}
.vf-severity.sev-low {
  color: var(--vf-green);
  border-color: color-mix(in srgb, var(--vf-green) 32%, transparent);
}
.vf-severity.sev-neutral {
  color: var(--vf-muted);
  border-color: var(--vf-line);
}
.vf-finding-card h3 {
  font-size: 13px;
  font-weight: 500;
  margin: 13px 0 9px;
}
.vf-finding-card > p {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  color: var(--vf-muted);
  margin-bottom: 15px;
}
.vf-finding-card details {
  margin-top: 12px;
  border-top: 1px solid var(--vf-line);
  padding-top: 9px;
  font-size: 10px;
}
.vf-finding-card summary {
  cursor: pointer;
  color: var(--vf-muted);
}
.vf-finding-card details code {
  display: block;
  margin: 7px 0;
  overflow-wrap: anywhere;
}
.vf-event {
  display: flex;
  gap: 12px;
  padding: 2px 0 21px;
  position: relative;
}
.vf-event:before {
  content: "";
  width: 1px;
  background: var(--vf-line);
  position: absolute;
  left: 3px;
  top: 11px;
  bottom: 0;
}
.vf-event:last-child:before {
  display: none;
}
.vf-event-dot {
  border-radius: 50%;
  width: 7px;
  height: 7px;
  background: var(--vf-accent);
  margin-top: 5px;
  flex-shrink: 0;
}
.vf-event > div {
  flex: 1;
  min-width: 0;
}
.vf-event > div > div {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.vf-event strong {
  font-size: 11px;
  font-weight: 500;
}
.vf-event time {
  font:
    9px Consolas,
    monospace;
  color: var(--vf-muted);
  padding-top: 2px;
}
.vf-event p {
  font-size: 10px;
  color: var(--vf-muted);
  margin-top: 5px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.vf-spin {
  animation: vf-spin 1.2s linear infinite;
}
@keyframes vf-spin {
  to {
    transform: rotate(360deg);
  }
}
@container (max-width:360px) {
  .vf-header {
    padding: 0 14px;
  }
  .vf-header-actions {
    gap: 4px;
  }
  .vf-connection {
    font-size: 9px;
  }
  .vf-brand > span {
    font-size: 10px;
    letter-spacing: 1px;
  }
  .vf-brand small {
    font-size: 9px;
  }
  .vf-task {
    padding-left: 14px;
    padding-right: 14px;
  }
  .vf-metrics {
    padding-left: 14px;
    padding-right: 14px;
  }
  .vf-chain-toolbar {
    padding-left: 12px;
    padding-right: 12px;
    gap: 6px;
  }
  .vf-legend {
    padding-left: 14px;
    padding-right: 14px;
    gap: 10px;
  }
  .vf-legend-tip {
    font-size: 8px;
  }
  .vf-tabs {
    padding-left: 14px;
  }
  .vf-metrics small {
    display: none;
  }
  .vf-footer {
    padding-left: 14px;
    padding-right: 14px;
  }
  .vf-intent-row {
    flex-wrap: wrap;
  }
  .vf-intent-row > .vf-badge {
    margin-left: 35px;
  }
  .vf-filter {
    max-width: 82px;
  }
  .vf-graph {
    height: 390px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vf-console *:not(.vf-native-surface *) {
    animation: none !important;
    transition: none !important;
  }
}


/* \u2500\u2500 Session & Project Cost View \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-console {
  --vf-cost-main: #60a5fa;
  --vf-cost-main-soft: rgba(59, 130, 246, 0.14);
  --vf-cost-planner: #f472b6;
  --vf-cost-planner-soft: rgba(244, 114, 182, 0.14);
  --vf-cost-builder: #fbbf24;
  --vf-cost-builder-soft: rgba(251, 191, 36, 0.14);
  --vf-cost-worker: #fb7185;
  --vf-cost-worker-soft: rgba(251, 113, 133, 0.14);
  --vf-cost-verifier: #34d399;
  --vf-cost-verifier-soft: rgba(52, 211, 153, 0.14);
  --vf-cost-subagent: #a5b4fc;
  --vf-cost-subagent-soft: rgba(165, 180, 252, 0.14);
}
.vf-console[data-vf-theme="light"] {
  --vf-cost-main: #2563eb;
  --vf-cost-main-soft: rgba(37, 99, 235, 0.1);
  --vf-cost-planner: #be3455;
  --vf-cost-planner-soft: rgba(190, 52, 85, 0.09);
  --vf-cost-builder: #d97706;
  --vf-cost-builder-soft: rgba(217, 119, 6, 0.1);
  --vf-cost-worker: #d94854;
  --vf-cost-worker-soft: rgba(217, 72, 84, 0.09);
  --vf-cost-verifier: #059669;
  --vf-cost-verifier-soft: rgba(5, 150, 105, 0.1);
  --vf-cost-subagent: #6366f1;
  --vf-cost-subagent-soft: rgba(99, 102, 241, 0.1);
}

.vf-tab-cost-badge {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--vf-cost-worker);
  background: var(--vf-cost-worker-soft);
  padding: 0 5px;
  border-radius: 999px;
}

.vf-cost-root {
  flex: 1 1 240px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  font-variant-numeric: tabular-nums;
}

.vf-cost-hero {
  flex: none;
  padding: 10px 14px 10px;
  border-bottom: 1px solid var(--vf-line);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-panel) 94%, var(--vf-cost-main)) 0%,
    var(--vf-panel) 100%
  );
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.vf-cost-hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
}

.vf-cost-total-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 140px;
}

.vf-cost-eyebrow {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-eyebrow svg {
  color: var(--vf-amber);
}

.vf-cost-warn-pill,
.vf-cost-muted-pill {
  font-style: normal;
  font-size: 9.5px;
  padding: 1px 6px;
  border-radius: 999px;
}

.vf-cost-warn-pill {
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 14%, transparent);
}

.vf-cost-muted-pill {
  color: var(--vf-muted);
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
}

.vf-cost-total-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
}

.vf-cost-total-amount {
  font-size: 22px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vf-text);
}

.vf-cost-plan-split {
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-kpis {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.vf-cost-kpi {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 5px 10px;
  border-radius: 7px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  min-width: 68px;
}

.vf-cost-kpi span {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-cost-kpi b {
  font-size: 12.5px;
  font-weight: 650;
  color: var(--vf-text);
}

.vf-cost-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.vf-cost-chip-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-cost-chip-btn:hover,
.vf-cost-chip-btn.is-active {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}

.vf-cost-refresh {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  display: grid;
  place-items: center;
  color: var(--vf-muted);
}

.vf-cost-refresh:hover {
  color: var(--vf-text);
  background: var(--vf-raised);
}

/* Role distribution stacked bar + legend */
.vf-cost-dist {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vf-cost-dist-bar {
  height: 6px;
  border-radius: 999px;
  background: var(--vf-raised);
  overflow: hidden;
  display: flex;
  gap: 1.5px;
}

.vf-cost-dist-seg {
  height: 100%;
  transition: width 0.25s ease;
}

.vf-cost-dist-seg.tone-main { background: var(--vf-cost-main); }
.vf-cost-dist-seg.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-dist-seg.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-dist-seg.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-dist-seg.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-dist-seg.tone-subagent { background: var(--vf-cost-subagent); }

.vf-cost-dist-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 10px;
}

.vf-cost-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  color: var(--vf-muted);
  border: 1px solid transparent;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.vf-cost-legend-item:hover,
.vf-cost-legend-item.is-active {
  background: var(--vf-raised);
  border-color: var(--vf-line);
  color: var(--vf-text);
}

.vf-cost-legend-item i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
}

.vf-cost-legend-item i.tone-main { background: var(--vf-cost-main); }
.vf-cost-legend-item i.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-legend-item i.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-legend-item i.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-legend-item i.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-legend-item i.tone-subagent { background: var(--vf-cost-subagent); }

.vf-cost-legend-item small {
  color: var(--vf-muted);
  opacity: 0.75;
  font-size: 10px;
}

.vf-cost-legend-item b {
  color: var(--vf-text);
  font-weight: 600;
}

.vf-cost-models-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
  border-top: 1px dashed var(--vf-line);
}

.vf-cost-model-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 9px;
  border-radius: 6px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  font-size: 10.5px;
}

.vf-cost-model-pill-name {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}

.vf-cost-model-pill-name b {
  font-weight: 600;
  color: var(--vf-text);
}

.vf-cost-model-pill-name small {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-cost-model-pill-val {
  color: var(--vf-muted);
}

.vf-cost-model-pill-val strong {
  color: var(--vf-text);
  font-weight: 650;
}

/* Interactive Tree Canvas */
.vf-cost-canvas {
  flex: 1 1 200px;
  min-height: 0;
  position: relative;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  background:
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--vf-line) 55%, transparent) 1px,
      transparent 0
    )
    0 0 / 22px 22px,
    var(--vf-bg);
}

.vf-cost-canvas:active {
  cursor: grabbing;
}

.vf-cost-stage {
  position: relative;
  transform-origin: 0 0;
  will-change: transform;
}

.vf-cost-edges {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: visible;
}

.vf-cost-edge {
  fill: none;
  stroke: var(--vf-edge);
  stroke-width: 1.25;
  opacity: 0.2;
  transition: opacity 0.16s ease, stroke-width 0.16s ease;
}

.vf-cost-edge.tone-main { stroke: var(--vf-cost-main); }
.vf-cost-edge.tone-planner { stroke: var(--vf-cost-planner); opacity: 0.45; stroke-width: 1.5; }
.vf-cost-edge.tone-builder { stroke: var(--vf-cost-builder); }
.vf-cost-edge.tone-worker { stroke: var(--vf-cost-worker); }
.vf-cost-edge.tone-verifier { stroke: var(--vf-cost-verifier); }
.vf-cost-edge.tone-subagent { stroke: var(--vf-cost-subagent); }

.vf-cost-edge.is-hot {
  opacity: 0.9;
  stroke-width: 2.1;
}

.vf-cost-edge.is-dim {
  opacity: 0.06;
}

/* Session Cost Card */
.vf-cost-card {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 12px 9px;
  border-radius: 10px;
  border: 1px solid var(--vf-line);
  border-top-width: 2.5px;
  background: var(--vf-panel);
  text-align: left;
  box-shadow: 0 2px 8px var(--vf-shadow);
  transition: transform 0.14s ease, box-shadow 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
}

.vf-cost-card.tone-main {
  border-color: color-mix(in srgb, var(--vf-cost-main) 45%, var(--vf-line));
  border-top-color: var(--vf-cost-main);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-main-soft) 90%, var(--vf-panel)) 0%,
    var(--vf-panel) 65%
  );
  box-shadow: 0 4px 14px color-mix(in srgb, var(--vf-cost-main) 14%, transparent);
}
.vf-cost-card.tone-planner {
  border-top-color: var(--vf-cost-planner);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-planner-soft) 75%, var(--vf-panel)) 0%,
    var(--vf-panel) 55%
  );
}
.vf-cost-card.tone-builder {
  border-top-color: var(--vf-cost-builder);
}
.vf-cost-card.tone-worker {
  border-top-color: var(--vf-cost-worker);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-worker-soft) 50%, var(--vf-panel)) 0%,
    var(--vf-panel) 55%
  );
}
.vf-cost-card.tone-verifier {
  border-top-color: var(--vf-cost-verifier);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-verifier-soft) 50%, var(--vf-panel)) 0%,
    var(--vf-panel) 55%
  );
}
.vf-cost-card.tone-subagent {
  border-top-color: var(--vf-cost-subagent);
}

.vf-cost-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px var(--vf-overlay-shadow);
  z-index: 3;
}

.vf-cost-card.is-selected {
  box-shadow:
    0 0 0 2px var(--vf-accent),
    0 8px 22px var(--vf-overlay-shadow);
  z-index: 4;
}

.vf-cost-card.is-dim {
  opacity: 0.42;
}

.vf-cost-card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.vf-cost-card-badge {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 22px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.vf-cost-card-badge.tone-main {
  border-radius: 6px;
  color: var(--vf-cost-main);
  background: var(--vf-cost-main-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-main) 35%, transparent);
}
.vf-cost-card-badge.tone-planner {
  color: var(--vf-cost-planner);
  background: var(--vf-cost-planner-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-planner) 30%, transparent);
}
.vf-cost-card-badge.tone-builder {
  color: var(--vf-cost-builder);
  background: var(--vf-cost-builder-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-builder) 32%, transparent);
}
.vf-cost-card-badge.tone-worker {
  color: var(--vf-cost-worker);
  background: var(--vf-cost-worker-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-worker) 30%, transparent);
}
.vf-cost-card-badge.tone-verifier {
  color: var(--vf-cost-verifier);
  background: var(--vf-cost-verifier-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-verifier) 30%, transparent);
}
.vf-cost-card-badge.tone-subagent {
  color: var(--vf-cost-subagent);
  background: var(--vf-cost-subagent-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-subagent) 30%, transparent);
}

.vf-cost-status-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--vf-green);
}

.vf-cost-status-dot.s-running {
  background: var(--vf-cost-main);
  box-shadow: 0 0 0 3px var(--vf-cost-main-soft);
}
.vf-cost-status-dot.s-failed,
.vf-cost-status-dot.s-cancelled {
  background: var(--vf-red);
}
.vf-cost-status-dot.s-paused,
.vf-cost-status-dot.s-pending {
  background: var(--vf-amber);
}

.vf-cost-card-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
  color: var(--vf-text);
}

.vf-cost-card-tag {
  flex: none;
  font-size: 9.5px;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--vf-line);
  color: var(--vf-muted);
  background: var(--vf-panel);
}

.vf-cost-card-tag.is-live {
  color: var(--vf-cost-main);
  border-color: color-mix(in srgb, var(--vf-cost-main) 35%, transparent);
  background: var(--vf-cost-main-soft);
}

.vf-cost-card-metric {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 2px;
  font-size: 13px;
  color: var(--vf-text);
}

.vf-cost-card-metric strong {
  font-weight: 650;
}

.vf-cost-dot-sep {
  color: var(--vf-muted);
  opacity: 0.7;
}

.vf-cost-card-money {
  font-weight: 700;
  color: var(--vf-text);
}

.vf-cost-card-unpriced {
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-card-bar {
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--vf-line) 75%, transparent);
  overflow: hidden;
}

.vf-cost-card-bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width 0.25s ease;
}

.vf-cost-card-bar > span.tone-main { background: var(--vf-cost-main); }
.vf-cost-card-bar > span.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-card-bar > span.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-card-bar > span.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-card-bar > span.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-card-bar > span.tone-subagent { background: var(--vf-cost-subagent); }
.vf-cost-card-bar > span.is-muted-bar { opacity: 0.4; }

.vf-cost-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-card-share {
  font-weight: 650;
}
.vf-cost-card-share.is-token-share {
  font-weight: 500;
  color: var(--vf-muted) !important;
}
.vf-cost-card-share.tone-main { color: var(--vf-cost-main); }
.vf-cost-card-share.tone-planner { color: var(--vf-cost-planner); }
.vf-cost-card-share.tone-builder { color: var(--vf-cost-builder); }
.vf-cost-card-share.tone-worker { color: var(--vf-cost-worker); }
.vf-cost-card-share.tone-verifier { color: var(--vf-cost-verifier); }
.vf-cost-card-share.tone-subagent { color: var(--vf-cost-subagent); }

/* Ranking List View */
.vf-cost-list-wrap {
  flex: 1 1 200px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.vf-cost-list-controls {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--vf-line);
  background: var(--vf-panel);
}

.vf-cost-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vf-cost-filter-pills button {
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 10.5px;
}

.vf-cost-filter-pills button.is-active,
.vf-cost-filter-pills button:hover {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}

.vf-cost-list {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.vf-cost-list-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  text-align: left;
  transition: border-color 0.14s ease, background 0.14s ease;
}

.vf-cost-list-row:hover {
  background: var(--vf-raised);
}

.vf-cost-list-row.is-selected {
  border-color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
}

.vf-cost-list-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf-cost-list-title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.vf-cost-list-title strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
}

.vf-cost-model-tag {
  flex: none;
  font-size: 9.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  color: var(--vf-muted);
}

.vf-cost-list-sub {
  font-size: 11px;
  color: var(--vf-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vf-cost-list-bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vf-cost-list-bar {
  flex: 1;
  max-width: 180px;
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--vf-line) 75%, transparent);
  overflow: hidden;
}

.vf-cost-list-bar > i {
  display: block;
  height: 100%;
  border-radius: inherit;
}

.vf-cost-list-bar > i.tone-main { background: var(--vf-cost-main); }
.vf-cost-list-bar > i.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-list-bar > i.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-list-bar > i.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-list-bar > i.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-list-bar > i.tone-subagent { background: var(--vf-cost-subagent); }

.vf-cost-list-bar-row small {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-cost-list-nums {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.vf-cost-list-nums strong {
  font-size: 13px;
  font-weight: 700;
}

.vf-cost-list-nums strong.is-unpriced {
  font-size: 11px;
  font-weight: 500;
  color: var(--vf-muted);
}

.vf-cost-list-nums span {
  font-size: 10.5px;
  color: var(--vf-muted);
}

/* Detail Drawer */
.vf-cost-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.vf-cost-role-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
}

.vf-cost-badge-inline {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
}

.vf-cost-role-pill.tone-main { color: var(--vf-cost-main); }
.vf-cost-role-pill.tone-main .vf-cost-badge-inline { background: var(--vf-cost-main-soft); }
.vf-cost-role-pill.tone-planner { color: var(--vf-cost-planner); }
.vf-cost-role-pill.tone-planner .vf-cost-badge-inline { background: var(--vf-cost-planner-soft); }
.vf-cost-role-pill.tone-builder { color: var(--vf-cost-builder); }
.vf-cost-role-pill.tone-builder .vf-cost-badge-inline { background: var(--vf-cost-builder-soft); }
.vf-cost-role-pill.tone-worker { color: var(--vf-cost-worker); }
.vf-cost-role-pill.tone-worker .vf-cost-badge-inline { background: var(--vf-cost-worker-soft); }
.vf-cost-role-pill.tone-verifier { color: var(--vf-cost-verifier); }
.vf-cost-role-pill.tone-verifier .vf-cost-badge-inline { background: var(--vf-cost-verifier-soft); }
.vf-cost-role-pill.tone-subagent { color: var(--vf-cost-subagent); }
.vf-cost-role-pill.tone-subagent .vf-cost-badge-inline { background: var(--vf-cost-subagent-soft); }

.vf-cost-detail-sub {
  font-size: 11.5px;
  color: var(--vf-muted);
}

.vf-cost-detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-detail-meta code {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
}

.vf-cost-detail-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}

.vf-cost-detail-grid > div {
  padding: 7px 9px;
  border-radius: 7px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vf-cost-detail-grid small {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-cost-detail-grid strong {
  font-size: 13px;
  font-weight: 650;
}

.vf-cost-detail-grid strong.is-money {
  color: var(--vf-cost-worker);
}

.vf-cost-detail-note {
  font-size: 10.5px;
}

.vf-cost-subtree-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 9px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--vf-accent) 8%, var(--vf-input));
  font-size: 11px;
}

.vf-cost-models-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.vf-cost-model-table {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vf-cost-model-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 10px;
  padding: 5px 8px;
  border-radius: 6px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  font-size: 11px;
}

.vf-cost-model-name {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
}

.vf-cost-model-name b {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vf-cost-model-name small {
  color: var(--vf-muted);
  font-size: 10px;
  flex-shrink: 0;
}

.vf-cost-model-tok {
  color: var(--vf-muted);
  font-size: 10.5px;
}

.vf-cost-model-money {
  font-weight: 650;
  min-width: 56px;
  text-align: right;
}

@container (max-width: 480px) {
  .vf-cost-detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}


/* \u2500\u2500 Findings Sort Toolbar & Human Verification Button \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-findings-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vf-line);
}

.vf-findings-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.vf-findings-filters button {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.vf-findings-filters button:hover,
.vf-findings-filters button.is-active {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
  font-weight: 600;
}

.vf-findings-toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.vf-findings-evidence-count {
  font-size: 11px;
  color: var(--vf-muted);
  font-variant-numeric: tabular-nums;
}

.vf-findings-sort {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-findings-sort select {
  border: 0;
  background: transparent;
  color: var(--vf-text);
  font-size: 11px;
  padding: 2px 0;
  outline: none;
}

.vf-finding-card.is-human-verified {
  border-color: color-mix(in srgb, var(--vf-green) 45%, var(--vf-line));
  border-left: 3px solid var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 4%, var(--vf-panel));
}

.vf-human-verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-green) 38%, transparent);
  border-radius: 999px;
  padding: 1px 7px;
}

.vf-console button.vf-human-verify-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
  font-weight: 500;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.vf-console button.vf-human-verify-btn:hover:enabled {
  border-color: color-mix(in srgb, var(--vf-green) 55%, var(--vf-line));
  color: var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 8%, var(--vf-panel));
}

.vf-console button.vf-human-verify-btn.is-verified {
  border-color: color-mix(in srgb, var(--vf-green) 60%, transparent);
  background: color-mix(in srgb, var(--vf-green) 16%, var(--vf-panel));
  color: var(--vf-green);
  font-weight: 650;
}

.vf-console button.vf-human-verify-btn.is-verified:hover:enabled {
  background: color-mix(in srgb, var(--vf-green) 24%, var(--vf-panel));
}


/* \u2500\u2500 Full Human Review Management \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-hr-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}

.vf-hr-stat {
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 7px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf-hr-stat span {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-hr-stat strong {
  font-size: 14px;
  font-weight: 650;
  color: var(--vf-text);
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}

.vf-hr-stat strong small {
  font-size: 10px;
  font-weight: 500;
  color: var(--vf-muted);
}

.vf-hr-stat.is-success strong {
  color: var(--vf-green);
}

.vf-hr-stat.is-danger strong {
  color: var(--vf-red);
}

.vf-hr-stat.is-info strong {
  color: var(--vf-accent);
}

@container (max-width: 520px) {
  .vf-hr-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.vf-hr-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  border-radius: 999px;
  padding: 1px 7px;
  border: 1px solid var(--vf-line);
  color: var(--vf-muted);
  background: var(--vf-raised);
}

.vf-hr-badge.is-confirmed {
  color: var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 14%, transparent);
  border-color: color-mix(in srgb, var(--vf-green) 42%, transparent);
}

.vf-hr-badge.is-false_positive {
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 12%, transparent);
  border-color: color-mix(in srgb, var(--vf-red) 40%, transparent);
}

.vf-hr-badge.is-duplicate {
  color: var(--vf-muted);
  background: color-mix(in srgb, var(--vf-muted) 12%, transparent);
  border-color: color-mix(in srgb, var(--vf-muted) 35%, transparent);
}

.vf-hr-badge.is-insufficient_evidence {
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 14%, transparent);
  border-color: color-mix(in srgb, var(--vf-amber) 42%, transparent);
}

.vf-hr-badge.is-fixed {
  color: #6366f1;
  background: color-mix(in srgb, #6366f1 14%, transparent);
  border-color: color-mix(in srgb, #6366f1 42%, transparent);
}

.vf-hr-badge.is-submitted {
  color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--vf-accent) 42%, transparent);
}

.vf-finding-card.is-false-positive {
  border-color: color-mix(in srgb, var(--vf-red) 35%, var(--vf-line));
  opacity: 0.84;
}

.vf-hr-note-preview {
  display: flex !important;
  align-items: flex-start !important;
  gap: 6px !important;
  font-size: 11px !important;
  color: var(--vf-text) !important;
  background: color-mix(in srgb, var(--vf-accent) 6%, var(--vf-bg));
  border: 1px solid color-mix(in srgb, var(--vf-accent) 22%, var(--vf-line));
  border-radius: 6px;
  padding: 6px 9px;
  margin: 0 0 10px !important;
  line-height: 1.5;
}

.vf-hr-note-preview svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--vf-accent);
}

.vf-hr-inline-time {
  color: var(--vf-muted);
  margin-left: 4px;
}

.vf-hr-editor {
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid var(--vf-line);
  border-radius: 8px;
  background: color-mix(in srgb, var(--vf-raised) 55%, var(--vf-bg));
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  text-align: left;
}

.vf-hr-top-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 12px;
}

.vf-hr-select-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.vf-hr-field-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--vf-text);
  white-space: nowrap;
}

.vf-hr-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px 0 9px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-text);
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.vf-hr-select-wrap:focus-within {
  border-color: var(--vf-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--vf-accent) 16%, transparent);
}

.vf-hr-select-icon {
  display: inline-flex;
  align-items: center;
  color: var(--vf-muted);
  flex-shrink: 0;
}

.vf-hr-select-wrap.is-confirmed {
  border-color: color-mix(in srgb, var(--vf-green) 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-confirmed .vf-hr-select-icon {
  color: var(--vf-green);
}

.vf-hr-select-wrap.is-false_positive {
  border-color: color-mix(in srgb, var(--vf-red) 45%, var(--vf-line));
}
.vf-hr-select-wrap.is-false_positive .vf-hr-select-icon {
  color: var(--vf-red);
}

.vf-hr-select-wrap.is-insufficient_evidence {
  border-color: color-mix(in srgb, var(--vf-amber) 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-insufficient_evidence .vf-hr-select-icon {
  color: var(--vf-amber);
}

.vf-hr-select-wrap.is-fixed {
  border-color: color-mix(in srgb, #6366f1 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-fixed .vf-hr-select-icon {
  color: #6366f1;
}

.vf-hr-select-wrap.is-submitted {
  border-color: color-mix(in srgb, var(--vf-accent) 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-submitted .vf-hr-select-icon {
  color: var(--vf-accent);
}

.vf-hr-select {
  border: 0;
  background: transparent;
  color: var(--vf-text);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 2px 4px 2px 0;
  outline: none;
  cursor: pointer;
  min-width: 190px;
}

.vf-hr-select:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.vf-hr-status-desc {
  font-size: 11px;
  color: var(--vf-muted);
}

.vf-hr-reviewed-at {
  font-size: 10.5px;
  color: var(--vf-muted);
  font-variant-numeric: tabular-nums;
}

.vf-hr-readonly-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 6px 9px;
  border-radius: 6px;
  font-size: 11px;
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 10%, transparent);
}

.vf-hr-note-field {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
}

.vf-hr-note-field textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  resize: vertical;
  min-height: 68px;
  padding: 8px 11px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-text);
  font: inherit;
  font-size: 11.5px;
  line-height: 1.55;
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.vf-hr-note-field textarea::placeholder {
  color: var(--vf-muted);
  opacity: 0.78;
}

.vf-hr-note-field textarea:focus {
  outline: none;
  border-color: var(--vf-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--vf-accent) 14%, transparent);
}

.vf-hr-note-field textarea:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.vf-hr-editor-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
}

.vf-hr-editor-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vf-console button.vf-hr-cancel-btn {
  padding: 5px 11px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-console button.vf-hr-cancel-btn:hover:enabled {
  color: var(--vf-text);
  border-color: var(--vf-muted);
}

.vf-console button.vf-hr-save-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 13px;
  border-radius: 6px;
  border: 1px solid var(--vf-accent);
  background: var(--vf-accent);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}

.vf-console button.vf-hr-save-btn:hover:enabled {
  filter: brightness(1.06);
}

.vf-console button.vf-hr-save-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.vf-hr-history {
  border-top: 1px solid var(--vf-line);
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 180px;
  overflow-y: auto;
}

.vf-hr-history-item {
  font-size: 10.5px;
  padding: 6px 8px;
  border-radius: 5px;
  background: var(--vf-panel);
  border: 1px solid var(--vf-line);
}

.vf-hr-history-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.vf-hr-history-top time {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-hr-history-item p {
  margin: 4px 0 0;
  color: var(--vf-muted);
  line-height: 1.45;
  white-space: pre-wrap;
}

/* \u2500\u2500 Task Execution Timeline View \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-timeline {
  padding: 16px 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.vf-tl-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.vf-tl-stat {
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 7px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf-tl-stat span {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-tl-stat strong {
  font-size: 14px;
  font-weight: 650;
  color: var(--vf-text);
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}

.vf-tl-stat strong small {
  font-size: 10px;
  font-weight: 400;
  color: var(--vf-muted);
}

.vf-tl-stat.is-danger strong {
  color: var(--vf-red);
}

@container (max-width: 520px) {
  .vf-tl-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.vf-tl-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vf-line);
}

.vf-tl-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vf-tl-filters button {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-tl-filters button.is-active,
.vf-tl-filters button:hover {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
  font-weight: 600;
}

.vf-tl-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.vf-tl-ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-tl-ctrl-btn:hover {
  color: var(--vf-text);
  border-color: var(--vf-accent);
}

.vf-tl-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.vf-tl-day-divider {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0 6px;
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-tl-day-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--vf-line);
}

.vf-tl-day-divider span {
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
  font-variant-numeric: tabular-nums;
}

.vf-tl-item {
  position: relative;
}

.vf-console button.vf-tl-row {
  width: 100%;
  display: grid;
  grid-template-columns: 44px 20px minmax(0, 1fr) 16px;
  align-items: start;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 7px;
  text-align: left;
  transition: background 0.14s ease;
}

.vf-console button.vf-tl-row:hover {
  background: var(--vf-raised);
}

.vf-tl-item.is-expanded > .vf-tl-row {
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
}

.vf-tl-clock {
  font-family: Consolas, ui-monospace, monospace;
  font-size: 11px;
  font-weight: 600;
  color: var(--vf-muted);
  padding-top: 2px;
  font-variant-numeric: tabular-nums;
}

.vf-tl-rail {
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: 5px;
  align-self: stretch;
}

.vf-tl-rail::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: -18px;
  width: 1.5px;
  background: var(--vf-line);
}

.vf-tl-item:last-child .vf-tl-rail::before {
  bottom: 50%;
}

.vf-tl-dot {
  position: relative;
  z-index: 1;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--vf-accent);
  border: 2px solid var(--vf-bg);
  box-shadow: 0 0 0 1px var(--vf-accent);
}

.vf-tl-dot.sev-success {
  background: var(--vf-green);
  box-shadow: 0 0 0 1px var(--vf-green);
}

.vf-tl-dot.sev-warning {
  background: var(--vf-amber);
  box-shadow: 0 0 0 1px var(--vf-amber);
}

.vf-tl-dot.sev-error {
  background: var(--vf-red);
  box-shadow: 0 0 0 1px var(--vf-red);
}

.vf-tl-main {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.vf-tl-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.vf-tl-title-row strong {
  font-size: 12px;
  font-weight: 600;
  color: var(--vf-text);
}

.vf-tl-chips {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
}

.vf-tl-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  padding: 1px 6px;
  border-radius: 999px;
  font-variant-numeric: tabular-nums;
}

.vf-tl-chip.is-error {
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-red) 35%, transparent);
}

.vf-tl-chip.is-cost {
  color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-accent) 28%, transparent);
}

.vf-tl-chip.is-tokens {
  color: var(--vf-muted);
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
}

.vf-tl-summary-text {
  font-size: 11px;
  color: var(--vf-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.vf-tl-chevron {
  color: var(--vf-muted);
  padding-top: 2px;
}

.vf-tl-detail {
  margin: 4px 10px 10px 68px;
  padding: 11px 12px;
  border-radius: 7px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.vf-tl-detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-tl-detail-meta span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.vf-tl-error-box {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--vf-red) 40%, transparent);
  background: color-mix(in srgb, var(--vf-red) 8%, transparent);
  color: var(--vf-red);
  font-size: 11px;
}

.vf-tl-error-box pre {
  margin: 4px 0 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 10.5px;
}

.vf-tl-snapshot-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.vf-tl-snapshot-grid > div {
  padding: 7px 8px;
  border-radius: 5px;
  background: var(--vf-bg);
  border: 1px solid var(--vf-line);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vf-tl-snapshot-grid span {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-tl-snapshot-grid b {
  font-size: 11px;
  font-weight: 600;
  color: var(--vf-text);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

@container (max-width: 520px) {
  .vf-tl-snapshot-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .vf-tl-detail {
    margin-left: 16px;
  }
}

.vf-tl-detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.vf-tl-raw {
  font-size: 10px;
  color: var(--vf-muted);
  border-top: 1px solid var(--vf-line);
  padding-top: 6px;
}

.vf-tl-raw summary {
  cursor: pointer;
}

.vf-tl-raw pre {
  margin: 6px 0 0;
  padding: 8px;
  border-radius: 5px;
  background: var(--vf-bg);
  color: var(--vf-text);
  max-height: 180px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

/* \u2500\u2500 Task Archiving, Read-Only Mode & ZIP Import/Export \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-archive-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-amber) 38%, transparent);
  flex-shrink: 0;
}

.vf-archived-banner {
  margin: 0 20px 10px;
  padding: 8px 12px;
  border-radius: 7px;
  border: 1px solid color-mix(in srgb, var(--vf-amber) 40%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-amber) 9%, var(--vf-panel));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
  color: var(--vf-text);
}

.vf-archived-banner > span {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.vf-archived-banner svg {
  color: var(--vf-amber);
  flex-shrink: 0;
}

.vf-archived-banner button {
  padding: 3px 9px;
  border-radius: 5px;
  border: 1px solid color-mix(in srgb, var(--vf-amber) 45%, var(--vf-line));
  background: var(--vf-panel);
  color: var(--vf-text);
  font-size: 10.5px;
  white-space: nowrap;
}

.vf-task-popover-footer {
  padding: 8px 10px;
  border-top: 1px solid var(--vf-line);
  display: flex;
  justify-content: flex-end;
}

.vf-archive-card {
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  padding: 11px 12px;
  background: var(--vf-bg);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.vf-archive-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.vf-archive-card-head strong {
  font-size: 11.5px;
  display: block;
}

.vf-archive-modes {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vf-archive-modes label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 9px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  cursor: pointer;
}

.vf-archive-modes label.is-selected {
  border-color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 8%, var(--vf-panel));
}

.vf-archive-modes label span {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vf-archive-modes b {
  font-size: 11px;
  color: var(--vf-text);
}

.vf-archive-modes small {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-settings-button.is-primary {
  background: var(--vf-accent);
  border-color: var(--vf-accent);
  color: #fff;
}

.vf-integrity-box {
  border-radius: 6px;
  padding: 9px 10px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.vf-integrity-box.is-ok {
  border-color: color-mix(in srgb, var(--vf-green) 42%, var(--vf-line));
}

.vf-integrity-box.is-fail {
  border-color: color-mix(in srgb, var(--vf-red) 45%, var(--vf-line));
}

.vf-integrity-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}

.vf-integrity-head strong {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.vf-integrity-box.is-ok .vf-integrity-head strong {
  color: var(--vf-green);
}

.vf-integrity-box.is-fail .vf-integrity-head strong {
  color: var(--vf-red);
}

.vf-integrity-head span {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-integrity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vf-integrity-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
}

.vf-integrity-list li span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.vf-integrity-list li.st-pass svg {
  color: var(--vf-green);
}

.vf-integrity-list li.st-warn svg {
  color: var(--vf-amber);
}

.vf-integrity-list li.st-fail svg {
  color: var(--vf-red);
}

.vf-integrity-list li small {
  color: var(--vf-muted);
  font-size: 10px;
  text-align: right;
}

.vf-import-picker input[type="file"] {
  width: 100%;
  font-size: 11px;
  color: var(--vf-text);
}

.vf-import-options {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 11px;
  color: var(--vf-text);
}

.vf-import-options label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.vf-import-success {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--vf-green) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-green) 10%, var(--vf-panel));
  font-size: 11px;
}

.vf-import-success p {
  margin: 3px 0 0;
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-settings-success {
  margin: 0;
  font-size: 11px;
  color: var(--vf-green);
}
`;var jt=`/* Compact sidebar: the canvas consumes the remaining space. */
.vf-console .vf-header {
  height: 38px;
  min-height: 38px;
  padding: 0 10px;
}
.vf-console .vf-brand {
  gap: 6px;
  color: var(--vf-accent);
}
.vf-console .vf-brand > span {
  font-size: 11px;
  letter-spacing: 0;
  font-weight: 500;
}
.vf-console .vf-header-actions {
  gap: 5px;
}
.vf-console .vf-body {
  display: flex;
  flex-direction: column;
  position: relative;
}
.vf-console .vf-body > * {
  flex-shrink: 0;
}
.vf-console .vf-sessions-panel {
  flex: 1 1 240px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.vf-console .vf-sessions-panel[hidden] {
  display: none;
}
.vf-native-surface {
  display: flex;
  flex: 1;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.vf-console .vf-task {
  position: relative;
  padding: 7px 10px 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.vf-console .vf-task-switcher { flex: 1; min-width: 0; position: static; }
.vf-console .vf-task-popover { left: 10px; right: 10px; top: calc(100% - 1px); }
.vf-console button.vf-lifecycle-button,
.vf-console button.vf-terminate-button {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 11px;
}
.vf-console button.vf-lifecycle-button.is-pause {
  border: 1px solid color-mix(in srgb, var(--vf-amber) 35%, var(--vf-line));
  color: var(--vf-amber);
}
.vf-console button.vf-lifecycle-button.is-pause:hover:enabled {
  background: color-mix(in srgb, var(--vf-amber) 10%, var(--vf-panel));
}
.vf-console button.vf-lifecycle-button.is-resume {
  border: 1px solid color-mix(in srgb, var(--vf-accent) 40%, var(--vf-line));
  color: var(--vf-accent);
}
.vf-console button.vf-lifecycle-button.is-resume:hover:enabled {
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}
.vf-console button.vf-terminate-button {
  border: 1px solid color-mix(in srgb, var(--vf-red) 25%, var(--vf-line));
  color: var(--vf-red);
}
.vf-console button.vf-terminate-button:hover:enabled { background: color-mix(in srgb, var(--vf-red) 8%, var(--vf-panel)); }
.vf-console .vf-termination-feedback { padding: 0 10px 6px; color: var(--vf-muted); font-size: 10px; }
.vf-console .vf-context-note, .vf-retention-notice {
  flex: none;
  margin: 4px 10px 7px;
  padding: 7px 9px;
  font-size: 11px;
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.vf-console .vf-session-context-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.vf-console button.vf-context-action {
  flex-shrink: 0;
  padding: 3px 7px;
  border-radius: 4px;
  border: 1px solid color-mix(in srgb, var(--vf-accent) 30%, var(--vf-line));
  background: var(--vf-panel);
  color: var(--vf-accent);
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}
.vf-console button.vf-context-action:hover {
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}
.vf-retention-notice { display: flex; justify-content: space-between; align-items: start; }
.vf-retention-notice > * { min-width: 0; }
.vf-retention-notice button { flex-shrink: 0; }
.vf-retention-notice summary, .vf-storage-overview summary, .vf-task-overview summary {
  cursor: pointer; color: var(--vf-accent); width: fit-content;
}
.vf-task-overview { margin: 0 10px 5px; font-size: 11px; overflow-wrap: anywhere; }
.vf-task-overview summary { color: var(--vf-muted); padding: 2px 0; }
.vf-task-overview summary > * { margin-left: 10px; font-variant-numeric: tabular-nums; }
.vf-task-overview strong, .vf-retention strong { color: var(--vf-amber); }
.vf-task-overview dl, .vf-storage-overview details dl { max-height: 170px; overflow: auto; margin-top: 5px; }
.vf-delete-dialog { max-height: 100%; overflow: auto; }
.vf-console .vf-metrics {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 4px 10px 7px;
}
.vf-console .vf-metrics > div {
  border: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 5px;
}
.vf-console .vf-metrics strong {
  font-size: 12px;
  margin: 0;
  font-weight: 500;
  gap: 5px;
}
.vf-console .vf-metrics small {
  display: none;
}
.vf-console .vf-metrics > div > span {
  font-size: 9px;
  gap: 4px;
}
.vf-console .vf-tabs {
  padding: 0 10px;
  gap: 14px;
  overflow-x: auto;
  scrollbar-width: none;
}
.vf-console .vf-tabs button {
  flex-shrink: 0;
  white-space: nowrap;
  padding-bottom: 7px;
  font-size: 10px;
}
.vf-console .vf-chain-toolbar {
  padding: 6px 10px;
  gap: 8px;
}
.vf-console .vf-graph-wrap {
  flex: 1 0 180px;
  min-height: 180px;
}
.vf-console .vf-graph {
  height: 100%;
  position: absolute;
  inset: 0;
}
.vf-console .vf-legend {
  padding: 5px 10px;
}
.vf-console .vf-agents {
  margin: 0;
  padding: 7px 10px;
  border-top: 1px solid var(--vf-line);
  max-height: 200px;
  overflow: auto;
}
.vf-console .vf-agents summary {
  list-style: none;
  cursor: pointer;
}
.vf-console .vf-agents summary::-webkit-details-marker {
  display: none;
}
.vf-console .vf-agents summary:after {
  content: "\u2304";
  color: var(--vf-muted);
}
.vf-console .vf-agents summary > .vf-muted {
  margin-left: auto;
}
.vf-console .vf-agents[open] summary:after {
  content: "\u2303";
}
.vf-console .vf-agent-items {
  margin-top: 5px;
  gap: 2px;
}
.vf-console .vf-agent-items > button {
  padding: 4px 0;
}
.vf-console .vf-footer {
  min-height: 25px;
  padding: 5px 10px;
  font-size: 9px;
}
.vf-console .vf-intent-list,
.vf-console .vf-findings,
.vf-console .vf-activity {
  flex: 1 0 180px;
  min-height: 0;
  overflow: auto;
  padding: 10px;
}
.vf-console .vf-detail {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 5;
  margin: 0;
  border-radius: 0;
  max-height: 48%;
  overflow: auto;
  border-width: 1px 0 0;
  box-shadow: 0 -5px 20px var(--vf-overlay-shadow);
  padding: 10px;
}
.vf-console .vf-detail h3 {
  margin: 4px 0;
}
.vf-console .vf-detail .vf-section-heading {
  position: sticky;
  top: -10px;
  margin-top: -1px;
  background: var(--vf-panel);
  z-index: 1;
  padding: 2px 0;
}
.vf-console .vf-settings {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 6;
  width: min(472px, calc(100% - 16px));
  max-height: calc(100% - 16px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vf-line);
  border-radius: 11px;
  background: var(--vf-panel);
  box-shadow: 0 10px 28px var(--vf-overlay-shadow), 0 2px 4px var(--vf-shadow);
  --vf-settings-tint: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}
.vf-settings-header {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 9px;
  padding: 10px 12px 8px;
}
.vf-settings-icon {
  display: grid;
  place-items: center;
  width: 27px;
  height: 27px;
  border-radius: 7px;
  background: var(--vf-settings-tint);
  color: var(--vf-accent);
}
.vf-settings-header h2 { flex: 1; margin: 0; font-size: 14px; font-weight: 650; }
.vf-settings-tabs {
  display: grid;
  flex-shrink: 0;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 2px;
  margin: 0 12px 2px;
  padding: 3px;
  border: 1px solid var(--vf-line);
  border-radius: 8px;
  background: var(--vf-input);
}
.vf-console .vf-settings-tabs button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 29px;
  padding: 0 2px;
  border-radius: 5px;
  color: var(--vf-muted);
  font-size: 11px;
  white-space: nowrap;
}
.vf-console .vf-settings-tabs button:hover { background: var(--vf-raised); color: var(--vf-text); }
.vf-console .vf-settings-tabs button[aria-selected="true"] {
  background: var(--vf-settings-tint);
  color: var(--vf-accent);
  font-weight: 650;
}
.vf-console .vf-settings-tabs button:focus-visible { outline-offset: -2px; }
.vf-settings-content { min-height: 0; overflow: auto; overscroll-behavior: contain; }
.vf-settings-pane { padding: 13px 14px 14px; }
.vf-settings-pane[hidden] { display: none; }
.vf-settings-form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; min-width: 0; }
.vf-settings-form > * { min-width: 0; }
.vf-storage-overview, .vf-retention, .vf-budget {
  display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px;
  padding-top: 11px; border-top: 1px solid var(--vf-line); overflow-wrap: anywhere;
}
.vf-storage-overview > h3, .vf-trash-location {
  display: flex; align-items: center; gap: 6px; font-size: 13px;
}
.vf-storage-overview h3 svg, .vf-trash-location svg { color: var(--vf-accent); }
.vf-console .vf-storage-overview button.vf-settings-button { justify-content: center; }
.vf-trash-location code, .vf-storage-overview select { min-width: 0; max-width: 100%; }
.vf-storage-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.vf-storage-confirm {
  display: grid;
  gap: 8px;
  padding: 9px 10px;
  border: 1px solid color-mix(in srgb, var(--vf-warn, #d97706) 40%, var(--vf-line));
  border-radius: 7px;
  background: color-mix(in srgb, var(--vf-warn, #d97706) 7%, var(--vf-surface));
  font-size: 12px;
  line-height: 1.5;
}
.vf-storage-confirm p { margin: 0; overflow-wrap: anywhere; }
.vf-storage-confirm-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.vf-console .vf-settings button.vf-settings-button.is-danger {
  border-color: color-mix(in srgb, var(--vf-bad, #dc2626) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-bad, #dc2626) 10%, var(--vf-surface));
  color: var(--vf-bad, #dc2626);
}
.vf-console .vf-settings button.vf-settings-button.is-danger:hover:enabled {
  background: color-mix(in srgb, var(--vf-bad, #dc2626) 18%, var(--vf-surface));
}
.vf-settings-values.vf-settings-values-3 { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
.vf-settings-values.vf-settings-values-3 > div:nth-child(n) { border-left: none; border-top: none; }
.vf-settings-values.vf-settings-values-3 > div { border-right: 1px solid var(--vf-line); border-bottom: 1px solid var(--vf-line); }
.vf-retention > label, .vf-budget-time { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; }
.vf-retention select { width: 7.5em; }
.vf-retention ul { max-height: 200px; overflow-y: auto; padding: 0; margin: 4px 0 0; }
.vf-retention li {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 10px;
  padding: 7px 0; border-bottom: 1px solid var(--vf-line); font-size: 11px;
}
.vf-retention li > :nth-child(even) { text-align: right; }
.vf-retention small { color: var(--vf-muted); font-size: 10px; }
.vf-budget {
  --budget-color: var(--vf-accent); background: var(--vf-input); padding: 9px 10px;
  border: 1px solid var(--vf-line); border-radius: 7px; font-variant-numeric: tabular-nums;
}
.vf-budget[data-warning=true] { --budget-color: var(--vf-amber); }
.vf-budget strong { color: var(--budget-color); }
.vf-budget progress { width: 100%; height: 7px; border: none; border-radius: 4px; accent-color: var(--budget-color); overflow: hidden; }
.vf-budget progress::-webkit-progress-bar { background: var(--vf-line); }
.vf-budget progress::-webkit-progress-value { background: var(--budget-color); }
.vf-budget-time { font-size: 11px; }
.vf-settings-values dd { overflow-wrap: anywhere; }
.vf-settings-section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.vf-settings-section-head h3 { font-size: 13px; font-weight: 650; }
.vf-settings-label { display: grid; gap: 5px; min-width: 0; font-weight: 500; }
.vf-settings-input {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 34px;
  padding: 5px 8px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  color: var(--vf-text);
  background: var(--vf-input);
  text-overflow: ellipsis;
}
.vf-settings-input:disabled { opacity: 0.6; }
.vf-settings-path-field { position: relative; display: block; min-width: 0; }
.vf-settings-path-field > svg {
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translateY(-50%);
  color: var(--vf-muted);
  pointer-events: none;
}
.vf-settings-path-field input { padding-left: 32px; }
.vf-settings-paths, .vf-settings-values {
  margin: 0;
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  background: var(--vf-input);
}
.vf-settings-paths > div { padding: 7px 9px; }
.vf-settings-paths > div + div { border-top: 1px solid var(--vf-line); }
.vf-settings-paths dt, .vf-settings-values dt, .vf-settings-task-id > span { font-size: 11px; color: var(--vf-muted); }
.vf-settings-paths dd { margin: 3px 0 0; }
.vf-settings-paths code, .vf-settings-task-id code { font-size: 11px; overflow-wrap: anywhere; }
.vf-settings-values { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.vf-settings-values > div { padding: 7px 10px; }
.vf-settings-values > div:nth-child(even) { border-left: 1px solid var(--vf-line); }
.vf-settings-values > div:nth-child(n + 3) { border-top: 1px solid var(--vf-line); }
.vf-settings-values dd { margin: 1px 0 0; font-size: 14px; font-weight: 650; font-variant-numeric: tabular-nums; }
.vf-settings-task-id { display: grid; gap: 3px; }
.vf-settings-worker-controls { display: grid; grid-template-columns: minmax(0, 120px) auto; align-items: end; gap: 10px; }
.vf-settings-switch { display: flex; align-items: center; gap: 6px; min-height: 34px; width: fit-content; cursor: pointer; }
.vf-settings-switch input {
  appearance: none;
  position: relative;
  width: 27px;
  height: 16px;
  margin: 0;
  border-radius: 12px;
  background: var(--vf-edge);
  cursor: pointer;
}
.vf-settings-switch input::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: white;
}
.vf-settings-switch input:checked { background: var(--vf-accent); }
.vf-settings-switch input:checked::after { left: 13px; }
.vf-settings-switch input:disabled { cursor: default; opacity: 0.6; }
@media (forced-colors: active) {
  .vf-settings-switch input { appearance: auto; }
  .vf-settings-switch input::after { display: none; }
}
.vf-settings-models { display: grid; gap: 6px; }
.vf-settings-model-row { display: grid; grid-template-columns: minmax(90px, 1fr) minmax(0, 2fr); align-items: center; gap: 8px; }
.vf-settings-presets { display: grid; gap: 5px; }
.vf-console .vf-settings button.vf-settings-preset {
  display: grid;
  gap: 2px;
  text-align: left;
  padding: 7px 9px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  background: var(--vf-input);
}
.vf-console .vf-settings button.vf-settings-preset strong { font-size: 11px; font-weight: 600; color: var(--vf-text); }
.vf-console .vf-settings button.vf-settings-preset span { font-size: 10px; color: var(--vf-muted); }
.vf-console .vf-settings button.vf-settings-preset:hover:enabled { background: var(--vf-raised); }
.vf-console .vf-settings button.vf-settings-preset.is-active {
  border-color: color-mix(in srgb, var(--vf-accent) 60%, var(--vf-line));
  background: var(--vf-settings-tint);
}
.vf-console .vf-settings button.vf-settings-preset.is-active strong { color: var(--vf-accent); }
.vf-settings-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 7px; }
.vf-console .vf-settings button.vf-settings-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 30px;
  padding: 4px 9px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  background: var(--vf-panel);
  font-weight: 500;
}
.vf-console .vf-settings button.vf-settings-button:hover:enabled { background: var(--vf-raised); }
.vf-console .vf-settings button.is-primary:enabled {
  border-color: transparent;
  color: #fff;
  background: color-mix(in srgb, var(--vf-accent) 74%, #243c65);
}
.vf-console .vf-settings button.is-primary:hover:enabled { background: color-mix(in srgb, var(--vf-accent) 60%, #243c65); }
.vf-console .vf-settings button.is-primary:disabled { background: var(--vf-raised); color: var(--vf-muted); }
.vf-settings-hint, .vf-settings-success, .vf-settings-error { font-size: 11px; overflow-wrap: anywhere; }
.vf-settings-hint { color: var(--vf-muted); }
.vf-settings-success, .vf-settings-error { padding: 6px 8px; border-radius: 5px; }
.vf-settings-success { color: var(--vf-green); background: color-mix(in srgb, var(--vf-green) 8%, var(--vf-panel)); }
.vf-settings-error { color: var(--vf-red); background: color-mix(in srgb, var(--vf-red) 8%, var(--vf-panel)); }
.vf-console .vf-settings button.vf-settings-link { margin-left: 8px; padding: 0; color: var(--vf-accent); text-decoration: underline; }
.vf-console { position: relative; }
[data-conversation-scroll]:has(.vf-center-view-host) > [data-composer-seat] {
  display: none !important;
}
.vf-center-view-host {
  isolation: isolate;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  box-sizing: border-box;
}
.vf-center-view-host > .vf-console {
  flex: 1;
  min-height: 0;
}
.vf-plugin-config-card {
  display: grid;
  gap: 8px;
  padding: 4px 0;
  font-size: 12px;
}
.vf-plugin-config-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.vf-plugin-config-options {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 2px;
  border-radius: 6px;
  border: 1px solid rgba(128, 138, 152, 0.28);
}
.vf-plugin-config-options button {
  padding: 4px 9px;
  border-radius: 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  cursor: pointer;
  opacity: 0.78;
}
.vf-plugin-config-options button[aria-checked="true"] {
  background: rgba(77, 120, 221, 0.16);
  color: #4d78dd;
  font-weight: 600;
  opacity: 1;
}
.vf-console .vf-report-panel {
  position: absolute;
  inset: 38px 0 25px;
  z-index: 8;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
  padding: 10px;
  background: var(--vf-panel);
  overflow: hidden;
}
.vf-console .vf-report-panel .vf-section-heading { flex-wrap: wrap; gap: 8px; }
.vf-report-panel .vf-section-heading small { color: var(--vf-muted); font-size: 10px; font-weight: 400; }
.vf-report-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; flex-wrap: wrap; }
.vf-report-switch {
  display: inline-flex;
  border: 1px solid var(--vf-line);
  border-radius: 5px;
  padding: 2px;
  gap: 2px;
  background: var(--vf-input);
}
.vf-console .vf-report-switch button {
  padding: 2px 7px;
  border-radius: 3px;
  font-size: 10px;
  color: var(--vf-muted);
}
.vf-console .vf-report-switch button.is-active {
  background: var(--vf-raised);
  color: var(--vf-accent);
  font-weight: 500;
}
.vf-report-path { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--vf-muted); font-size: 10px; }
.vf-console .vf-report-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overflow-wrap: anywhere;
  padding: 10px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  background: var(--vf-input);
  font-size: 11px;
  line-height: 1.8;
}
.vf-report-content h1 { font-size: 15px; margin: 0 0 12px; }
.vf-report-content h2 { font-size: 12px; margin: 20px 0 8px; padding-top: 10px; border-top: 1px solid var(--vf-line); }
.vf-report-content h3 { font-size: 11px; margin: 14px 0 6px; color: var(--vf-text); }
.vf-console .vf-report-content p { margin: 6px 0; color: var(--vf-muted); }
.vf-console .vf-report-content pre { white-space: pre-wrap; overflow-wrap: anywhere; margin: 5px 0 12px; padding: 8px; border-radius: 4px; background: var(--vf-raised); font-size: 11px; }
.vf-report-content blockquote { margin: 12px 0; padding: 6px 10px; border-left: 2px solid var(--vf-accent); color: var(--vf-muted); }
.vf-report-content ul, .vf-report-content ol { padding-left: 18px; margin: 6px 0; }
.vf-finding-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 4px; }
.vf-console .vf-report-entry { margin-right: 0; }
.vf-report-entry small { color: var(--vf-muted); font-size: 10px; }
.vf-verifying-pill { display: inline-flex; align-items: center; gap: 4px; }
.vf-verification-summary {
  margin: 0 0 8px;
  padding: 6px 8px;
  border-radius: 5px;
  background: var(--vf-raised);
  color: var(--vf-muted);
  font-size: 10px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.vf-verification-summary.is-rejected b { color: var(--vf-red); font-weight: 500; }
.vf-skipped-empty-note { margin: 0 0 10px; }
.vf-skipped-group {
  margin-top: 12px;
  border: 1px dashed var(--vf-line);
  border-radius: 7px;
  padding: 8px 10px;
  background: var(--vf-input);
}
.vf-skipped-group > summary {
  cursor: pointer;
  font-size: 11px;
  color: var(--vf-muted);
  user-select: none;
}
.vf-skipped-list { margin-top: 10px; }
.vf-finding-card.is-skipped { opacity: 0.92; }
.vf-finding-tags { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 5px; }
.vf-impact-category {
  display: inline-flex;
  align-items: center;
  font-size: 9px;
  color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-accent) 30%, transparent);
  border-radius: 3px;
  padding: 1px 5px;
}
.vf-console .vf-empty {
  flex: 1 0 160px;
  min-height: 160px;
}
.vf-console .vf-alert {
  margin: 0 10px 7px;
  padding: 7px;
}
@container (max-width: 360px) {
  .vf-console .vf-metrics {
    gap: 13px;
  }
  .vf-console .vf-map-hint {
    font-size: 8px;
    left: 6px;
  }
  .vf-console .vf-zoom {
    right: 6px;
  }
}
`;var yt="vulfinder:console";function Wa(e,a){if(e){if(typeof e.get=="function"){let o=e.get(a);if(o!==void 0)return o;if(!Object.prototype.hasOwnProperty.call(e,a))return}try{return e[a]}catch{return}}}var Tr=new WeakMap;function Ls(e){let a=Tr.get(e);if(a)return a;if(typeof Proxy!="function"||typeof e.get!="function")return e;let o=r=>e.get(r);return a=new Proxy({},{get(r,n){if(n==="get")return o;if(typeof n=="string"){let s=o(n);if(s!==void 0)return s}try{let s=Reflect.get(e,n);return typeof s=="function"?s.bind(e):s}catch{return}}}),Tr.set(e,a),a}var Mr=new WeakMap;function Is(e){let a=Mr.get(e);if(!a){let o={};a={getSnapshot:()=>e.getSnapshot?.()??o,subscribe:r=>e.subscribeState?.(r)??(()=>{})},Mr.set(e,a)}return a}function ys(e,a){try{let o=Wa(e,"sidebarRight"),r=o?.mounted?.getSnapshot?.();if(r&&typeof o?.tabsIn=="function"){for(let s of o.tabsIn(r))s?.kind===yt&&o.close?.(s.id);return}let n=o?.active?.();if(n?.kind===yt){o?.close?.(n.id);return}a?.closeTab?.(yt)}catch{}}function ks(){let e=qt(),[a,o]=Le.default.useState(!1),r=async n=>{if(a||n===e)return;let s=e;o(!0),be.set(n);try{let u=await Gt.configurePlacement(n);be.set(u.consolePlacement)}catch{be.set(s)}finally{o(!1)}};return Le.default.createElement(Le.default.Fragment,null,Le.default.createElement("style",null,jt),Le.default.createElement("div",{className:"vf-plugin-config-card"},Le.default.createElement("div",{className:"vf-plugin-config-row"},Le.default.createElement("span",null,"\u6F0F\u6D1E\u63A7\u5236\u53F0\u663E\u793A\u4F4D\u7F6E"),Le.default.createElement("div",{className:"vf-plugin-config-options",role:"radiogroup","aria-label":"\u6F0F\u6D1E\u63A7\u5236\u53F0\u663E\u793A\u4F4D\u7F6E"},[{value:"both",label:"\u540C\u65F6\u663E\u793A"},{value:"center",label:"\u4E2D\u95F4\u5BF9\u8BDD\u533A"},{value:"sidebar",label:"\u53F3\u4FA7\u8FB9\u680F"}].map(n=>Le.default.createElement("button",{key:n.value,type:"button",role:"radio",disabled:a,"aria-checked":e===n.value,title:Ot.find(s=>s.value===n.value)?.desc,onClick:()=>void r(n.value)},n.label))))))}var Cs="dsh-vulfinder-client",ws=["slots"];function Ss(e){be.syncFromServer();let a=Wa(e,"betterSidebar"),o=n=>{let s=Wa(n,"betterSidebar")??Wa(e,"betterSidebar");if(!s?.registerTab)return;a=s;let u,l=()=>s.registerTab({id:yt,title:"\u6F0F\u6D1E\u63A7\u5236\u53F0",description:"\u8FFD\u8E2A\u610F\u56FE\u3001\u4E8B\u5B9E\u4E0E\u6F0F\u6D1E\u53D1\u73B0\u7684\u63A2\u7D22\u94FE\u8DEF",order:35,single:!0,icon:C=>Le.default.createElement(Dt,{size:C}),component:C=>Le.default.createElement(Le.default.Fragment,null,Le.default.createElement("style",null,Io+jt),Le.default.createElement(bo,{source:Gt,visible:C?.visible!==!1,preferredSessionId:C?.scope?.sessionId,renderAgentSessions:(M,c,L)=>Le.default.createElement(Lo,{service:s,hostProps:C,active:M,task:c,taskLoading:L})}))}),x=()=>{let C=io(be.getSnapshot()).sidebar;if(C&&!u)u=l();else if(!C&&u){ys(e,s);let M=u;u=void 0,M()}};x();let b=be.subscribe(x),v=n?.effect?n:e;v.effect&&v.effect(()=>()=>{b();let C=u;u=void 0,C?.()},"vulfinder console tab")};e.inject?e.inject(["betterSidebar"],o):o(e);let r=Wa(e,"slots");if(r?.inject&&r?.register){let n,s;try{n=r.inject("conversation.view",()=>{let u,l=()=>r.register({name:"conversation.view",id:yt,order:15,label:"\u6F0F\u6D1E\u63A7\u5236\u53F0"},v=>{let C=typeof v?.sessionId=="string"?v.sessionId:void 0,M=a??Wa(e,"betterSidebar"),c=M?{ctx:Ls(e),store:Is(M),scope:C?{sessionId:C}:void 0,visible:!0}:void 0;return Le.default.createElement("div",{className:"vf-center-view-host","data-conversation-composer-overlay":""},Le.default.createElement("style",null,Io+jt),Le.default.createElement(bo,{source:Gt,visible:!0,preferredSessionId:C,renderAgentSessions:M&&c?(L,i,p)=>Le.default.createElement(Lo,{service:M,hostProps:c,active:L,task:i,taskLoading:p}):void 0}))}),x=()=>{let v=io(be.getSnapshot()).center;if(v&&!u)u=l();else if(!v&&u){let C=u;u=void 0,C()}};x();let b=be.subscribe(x);return()=>{b();let v=u;u=void 0,v?.()}})}catch(u){console.warn("[dsh-vulfinder] conversation.view registration failed:",u)}try{s=r.inject("plugins.bundle.config",()=>r.register({name:"plugins.bundle.config",key:"dsh-vulfinder"},()=>Le.default.createElement(ks)))}catch(u){console.warn("[dsh-vulfinder] plugins.bundle.config registration failed:",u)}e.effect&&e.effect(()=>()=>{n?.(),s?.()},"vulfinder center view and plugin config")}}
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/archive.js:
lucide-react/dist/esm/icons/arrow-down-up.js:
lucide-react/dist/esm/icons/arrow-up-down.js:
lucide-react/dist/esm/icons/arrow-up-right.js:
lucide-react/dist/esm/icons/check-check.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/circle-check.js:
lucide-react/dist/esm/icons/circle-x.js:
lucide-react/dist/esm/icons/clock.js:
lucide-react/dist/esm/icons/coins.js:
lucide-react/dist/esm/icons/compass.js:
lucide-react/dist/esm/icons/copy-check.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/cpu.js:
lucide-react/dist/esm/icons/crosshair.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/file-archive.js:
lucide-react/dist/esm/icons/file-check-2.js:
lucide-react/dist/esm/icons/file-warning.js:
lucide-react/dist/esm/icons/flask-conical.js:
lucide-react/dist/esm/icons/folder-open.js:
lucide-react/dist/esm/icons/folder-sync.js:
lucide-react/dist/esm/icons/git-fork.js:
lucide-react/dist/esm/icons/hard-drive.js:
lucide-react/dist/esm/icons/history.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/list.js:
lucide-react/dist/esm/icons/loader-circle.js:
lucide-react/dist/esm/icons/lock-open.js:
lucide-react/dist/esm/icons/lock.js:
lucide-react/dist/esm/icons/maximize-2.js:
lucide-react/dist/esm/icons/message-square-text.js:
lucide-react/dist/esm/icons/minus.js:
lucide-react/dist/esm/icons/moon.js:
lucide-react/dist/esm/icons/network.js:
lucide-react/dist/esm/icons/octagon-alert.js:
lucide-react/dist/esm/icons/panel-top.js:
lucide-react/dist/esm/icons/pause.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/refresh-cw.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/send.js:
lucide-react/dist/esm/icons/settings-2.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/shield.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/square.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/target.js:
lucide-react/dist/esm/icons/trash-2.js:
lucide-react/dist/esm/icons/triangle-alert.js:
lucide-react/dist/esm/icons/unplug.js:
lucide-react/dist/esm/icons/upload.js:
lucide-react/dist/esm/icons/wrench.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

return module.exports;}});
