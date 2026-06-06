# server.py
import logging
import os
import time

from alarm_logic import (
    logic_a,
    logic_b,
    logic_c,
    logic_d,
    logic_e,
    logic_f,
    logic_g,
    logic_h,
    logic_i,
    logic_j,
    logic_k,
    logic_l,
)
from dga_diagnostics import DGADecisionEngine, GasSample
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

#from influxdb_client import Point
from pydantic import BaseModel

# -------------------------------
# InfluxDB config
# -------------------------------
INFLUX_HOST = os.getenv("INFLUX_HOST", "localhost")
INFLUX_PORT = int(os.getenv("INFLUX_PORT", 8086))
INFLUX_BUCKET = os.getenv("INFLUX_BUCKET", "monitoring")
INFLUX_ORG = os.getenv("INFLUX_ORG", "my-org")
INFLUX_TOKEN = os.getenv("INFLUX_TOKEN", "my-token")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("server")

# -------------------------------
# InfluxDB client
# -------------------------------
# try:
#     client = InfluxDBClient(
#         url=f"http://{INFLUX_HOST}:{INFLUX_PORT}",
#         token=INFLUX_TOKEN,
#         org=INFLUX_ORG
#     )
#     write_api = client.write_api(write_options=SYNCHRONOUS)
# except Exception:
#     logger.exception("Failed to connect to InfluxDB")
#     client = None
#     write_api = None

# -------------------------------
# FastAPI setup
# -------------------------------
app = FastAPI()
origins = [
        "http://localhost",
        "http://localhost:3000",  # Example: If your frontend runs on port 3000
        "http://127.0.0.1:3000",
        "http://192.168.254.145:3000"
        # Add any other origins your frontend might use
    ]

app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,  # List of allowed origins
        allow_credentials=True,  # Allow cookies to be sent with requests
        allow_methods=["*"],  # Allow all standard HTTP methods
        allow_headers=["*"],  # Allow all standard headers
    )
last_values = {"A": 0, "B": 0, "C": 0, "D" : 0, "E" : 0,"F" : 0, "G" : 0, "H" : 0, "I" : 0, "J" : 0, "K" : 0, "L" : 0}

# DGA latest cache (for dashboard)
last_dga_result = None
last_dga_result_manual = None
# DGA engine
dga_engine = DGADecisionEngine()

class Signal(BaseModel):
    value: float

class DGASignal(BaseModel):
    H2: float
    CH4: float
    C2H6: float
    C2H4: float
    C2H2: float
    CO: float
    CO2: float
    O2: float
    H2O: float
# def write_signal(name, value, level, alarm, action):
    # if not write_api:
    #     raise RuntimeError("InfluxDB client not initialized")
    # p = (
    #     Point("signals")
    #     .tag("source", name)
    #     .field("value", value)
    #     .field("level", level)
    #     .field("alarm", alarm)
    #     .field("action", action)
    #     .time(time.time_ns())
    # )
    #write_api.write(bucket=INFLUX_BUCKET, record=p)

# def write_dga_to_influx(dga_payload: dict):
#     """
#     dga_payload is the dict returned by dga_engine.get_four_suggestions()
#     """
#     # if not write_api:
#     #     raise RuntimeError("InfluxDB client not initialized")

#     raw = dga_payload["raw_gases"]
#     sugg = dga_payload["suggestions"]

    # p = (
    #     Point("dga_signals")
    #     .tag("source", "DGA")
    #     .field("H2", float(raw["H2"]))
    #     .field("CH4", float(raw["CH4"]))
    #     .field("C2H6", float(raw["C2H6"]))
    #     .field("C2H4", float(raw["C2H4"]))
    #     .field("C2H2", float(raw["C2H2"]))
    #     .field("CO", float(raw["CO"]))
    #     .field("CO2", float(raw["CO2"]))
    #     .field("O2", float(raw["O2"]))
    #     .field("H2O", float(raw["H2O"]))
    #     .field("TDCG", float(dga_payload["tdcg"]))
    #     .field("IEEE_based", sugg["IEEE_based"])
    #     .field("Rogers_IEC_based", sugg["Rogers_IEC_based"])
    #     .field("Duval_based", sugg["Duval_based"])
    #     .field("Doernenburg_based", sugg["Doernenburg_based"])
    #     .time(time.time_ns())
    # )
    #write_api.write(bucket=INFLUX_BUCKET, record=p)

# -------------------------------
# POST endpoints (send signal)
# -------------------------------
@app.post("/signal/a")
def signal_a(sig: Signal):
    try:
        level, alarm, action = logic_a(sig.value)
        last_values["A"] = sig.value
        #
        # write_signal("A", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal A")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/b")
def signal_b(sig: Signal):
    try:
        level, alarm, action = logic_b(sig.value)
        last_values["B"] = sig.value
        #write_signal("B", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal B")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/c")
def signal_c(sig: Signal):
    try:
        level, alarm, action = logic_c(sig.value)
        last_values["C"] = sig.value
        #write_signal("C", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal C")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/d")
def signal_d(sig: Signal):
    try:
        level, alarm, action = logic_d(sig.value)
        last_values["D"] = sig.value
        #write_signal("d", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal D")
        raise HTTPException(status_code=500, detail="Internal error")      


@app.post("/signal/e")
def signal_e(sig: Signal):
    try:
        level, alarm, action = logic_e(sig.value)
        last_values["E"] = sig.value
        #write_signal("E", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal E")
        raise HTTPException(status_code=500, detail="Internal error")


@app.post("/signal/f")
def signal_f(sig: Signal):
    try:
        level, alarm, action = logic_f(sig.value)
        last_values["F"] = sig.value
        #write_signal("F", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal F")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/g")
def signal_g(sig: Signal):
    try:
        level, alarm, action = logic_g(sig.value)
        last_values["G"] = sig.value
        #write_signal("G", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal G")
        raise HTTPException(status_code=500, detail="Internal error")


@app.post("/signal/h")
def signal_h(sig: Signal):
    try:
        level, alarm, action = logic_h(sig.value)
        last_values["H"] = sig.value
        #write_signal("H", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal H")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/i")
def signal_i(sig: Signal):
    try:
        level, alarm, action = logic_i(sig.value)
        last_values["I"] = sig.value
        #write_signal("I", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal I")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/j")
def signal_j(sig: Signal):
    try:
        level, alarm, action = logic_j(sig.value)
        last_values["J"] = sig.value
        #write_signal("J", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal J")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/k")
def signal_k(sig: Signal):
    try:
        level, alarm, action = logic_k(sig.value)
        last_values["K"] = sig.value
        #write_signal("K", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal K")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/l")
def signal_l(sig: Signal):
    try:
        level, alarm, action = logic_l(sig.value)
        last_values["L"] = sig.value
        #write_signal("L", sig.value, level, alarm, action)
        return {"value": sig.value, "level": level, "alarm": alarm, "action": action}
    except Exception:
        logger.exception("Error processing signal L")
        raise HTTPException(status_code=500, detail="Internal error")

@app.post("/signal/dga")
def signal_dga(sig: DGASignal):
    global last_dga_result
    try:
        sample = GasSample(
            timestamp=time.time(),
            H2=sig.H2,
            CH4=sig.CH4,
            C2H6=sig.C2H6,
            C2H4=sig.C2H4,
            C2H2=sig.C2H2,
            CO=sig.CO,
            CO2=sig.CO2,
            O2=sig.O2,
            H2O=sig.H2O,
        )
        dga_engine.add_sample(sample)
        result = dga_engine.get_four_suggestions()
        last_dga_result = result

        # write to Influx
        #write_dga_to_influx(result)

        return result
    except Exception:
        logger.exception("Error processing DGA signal")
        raise HTTPException(status_code=500, detail="Internal error")


# manual adding 
@app.post("/signal/dga-manual")
def signal_dga(sig: DGASignal):
    global last_dga_result_manual
    try:
        sample = GasSample(
            timestamp=time.time(),
            H2=sig.H2,
            CH4=sig.CH4,
            C2H6=sig.C2H6,
            C2H4=sig.C2H4,
            C2H2=sig.C2H2,
            CO=sig.CO,
            CO2=sig.CO2,
            O2=sig.O2,
            H2O=sig.H2O,
        )
        dga_engine.add_sample(sample)
        result = dga_engine.get_four_suggestions_manual()
        last_dga_result_manual = result

        # write to Influx
        #write_dga_to_influx(result)

        return result
    except Exception:
        logger.exception("Error processing DGA signal")
        raise HTTPException(status_code=500, detail="Internal error")
# -------------------------------
# GET endpoints (for live dashboard)
# -------------------------------
@app.get("/signal/a")
def get_a():
    return JSONResponse({"value": last_values["A"]})

@app.get("/signal/b")
def get_b():
    return JSONResponse({"value": last_values["B"]})

@app.get("/signal/c")
def get_c():
    return JSONResponse({"value": last_values["C"]})

@app.get("/signal/d")
def get_d():
    return JSONResponse({"value": last_values["D"]})

@app.get("/signal/e")
def get_e():
    return JSONResponse({"value": last_values["E"]})

@app.get("/signal/f")
def get_f():
    return JSONResponse({"value": last_values["F"]})

@app.get("/signal/g")
def get_g():
    return JSONResponse({"value": last_values["G"]})
    
@app.get("/signal/h")
def get_h():
    return JSONResponse({"value": last_values["H"]})
    
@app.get("/signal/i")
def get_i():
    return JSONResponse({"value": last_values["I"]})
    
@app.get("/signal/j")
def get_j():
    return JSONResponse({"value": last_values["J"]})

@app.get("/signal/k")
def get_k():
    return JSONResponse({"value": last_values["K"]})
    
@app.get("/signal/l")
def get_l():
    return JSONResponse({"value": last_values["L"]})


@app.get("/signal/dga")
def get_dga():
    if last_dga_result is None:
        return JSONResponse({"error": "No DGA data yet"}, status_code=404)
    return JSONResponse(last_dga_result)
@app.get("/signal/dga-manual")
def get_dga_manual():
    if last_dga_result_manual is None:
        return JSONResponse({"error": "No DGA data yet"}, status_code=404)
    return JSONResponse(last_dga_result_manual)