// Solo escribimos en la consola en desarrollo (npm run dev).
// import.meta.env.DEV lo pone Vite: es true con "npm run dev" y false en el build.

export function consoleLog(data) {
    if (import.meta.env.DEV) {
        console.log(data);
    }
}

export function consoleError(data) {
    if (import.meta.env.DEV) {
        console.error(data);
    }
}