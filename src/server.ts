import app from "./app"
import config from "./config/envConfig"

app.listen(config.PORT,'0.0.0.0',()=>{
    console.log(`App running to port ${config.PORT}`)
})