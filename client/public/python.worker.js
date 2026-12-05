importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
const runtime = loadPyodide();
self.onmessage = async ({data:{code,tests}}) => {
  let output = '';
  let scope;
  try {
    const py = await runtime;
    py.setStdout({batched:s=>{if(output.length<20000)output+=s+'\n';}});
    py.setStderr({batched:s=>{if(output.length<20000)output+=s+'\n';}});
    scope=py.toPy({});
    await py.loadPackagesFromImports(code);
    await py.runPythonAsync(code,{globals:scope});
    const results=[];
    for(const test of tests){
      try {
        scope.set('_expected_json',JSON.stringify(test.expected));
        const passed=await py.runPythonAsync(`(${test.expression}) == __import__('json').loads(_expected_json)`,{globals:scope});
        results.push({...test,passed:passed===true});
      } catch(e){results.push({...test,passed:false,error:String(e)});}
    }
    self.postMessage({output,results});
  } catch(e){self.postMessage({output,error:String(e)});}
  finally{scope?.destroy();}
};
