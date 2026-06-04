export const generateCode = (name:string,code?:string)=>{
    if(code)
    return `${code}.${name.trim().toUpperCase().split(' ').join('_')}`
    return `${name.trim().toUpperCase().split(' ').join('_')}`
}