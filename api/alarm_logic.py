def logic_a(value):
    if value > 80:
        return "CRITICAL", 1, "Cool down system1"
    elif value > 60:
        return "WARN", 1, "Reduce load"
    return "OK", 0, "Normal"

def logic_b(value):
    if value > 120:
        return "CRITICAL", 1, "Cool down system2"
    elif value > 90:
        return "WARN", 1, "turn on fan"
    return "OK", 0, "Normal"

def logic_c(value):
    if value > 7:
        return "CRITICAL", 1, "Cool down system3"
    elif value > 4:
        return "WARN", 1, "check the oil filter"
    return "OK", 0, "Normal"

def logic_d(value):
    if value > 20:
        return "CRITICAL", 1, "Cool down system2"
    return "CRITICAL", 0, "Cool down system2"    


def logic_e(value):
    if value > 78:
        return "CRITICAL", 1, "Cool down system4"
    elif value > 96:
        return "WARN", 1, "check the insolator paper"
    return "OK", 0, "Normal"


def logic_f(value):
    if value > 40:
        return "CRITICAL", 1, "Transformer capacity"
    elif value > 80:
        return "WARN", 1, "no suggestion"
    return "OK", 0, "Normal"

def logic_g(value):
    if value > 30:
        return "CRITICAL", 1, "booshing 1 vlotage"
    elif value > 82:
        return "WARN", 1, "monitore load on transformer"
    return "OK", 0, "Normal"


def logic_h(value):
    if value > 59:
        return "CRITICAL", 1, "booshing 2 vlotage"
    elif value > 64:
        return "WARN", 1, "monitore load on transformer"
    return "OK", 0, "Normal"

def logic_i(value):
    if value > 82:
        return "CRITICAL", 1, "booshing 3 vlotage"
    elif value > 66:
        return "WARN", 1, "monitore load on transformer"
    return "OK", 0, "Normal"

def logic_j(value):
    if value > 83:
        return "CRITICAL", 1, "booshing 1 temperature"
    elif value > 67:
        return "WARN", 1, "Reduce load"
    return "OK", 0, "Normal"

def logic_k(value):
    if value > 85:
        return "CRITICAL", 1, "booshing 2 temperature"
    elif value > 66:
        return "WARN", 1, "Reduce load"
    return "OK", 0, "Normal"    

def logic_l(value):
    if value > 80:
        return "CRITICAL", 1, "booshing 3 temperature"
    elif value > 60:
        return "WARN", 1, "Reduce load"
    return "OK", 0, "Normal"    