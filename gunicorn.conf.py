import os

bind = f"0.0.0.0:{os.getenv('PORT', '10000')}"

workers = 1
threads = 2

timeout = 60
graceful_timeout = 30

accesslog = "-"
errorlog = "-"

loglevel = "info"