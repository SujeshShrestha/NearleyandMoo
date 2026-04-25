const nearley = require("nearley");
const grammar = require("./grammar.js");


console.log ("Hello, Nearley and Moo!");



function parseandEval(input) {
    const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar));
    parser.feed(input); 

    if(parser.results.length > 1) {
        throw new Error("Ambiguous grammar detected. Multiple parse results.");
    }
    return parser.results[0];
}


const cases = [
["1 + 2 = 3", true],
["6 < 10 / 2 + 1", false],
["12 + 3 != 4 / 2 + 5", true],

];
let pass =0;
let fail =0;

for(const [input, expected] of cases) {
try{
const out = parseandEval(input);
const ok = expected === "error"?false: out === expected;;
if(ok) {
    pass++;
    //console.log(`PASS: ${input} => ${out}`);
} else {
    fail++;
    console.log(`FAIL: ${input} \n expected: ${expected},\n got: ${out}`);
}
}
catch(e) {
    if(expected === "error") {
        pass++;
        
    } else {
        fail++;
            console.log(`FAIL: ${input} \n expected: ${expected},\n got: ${String(e.message)}`);

    }
}
}
