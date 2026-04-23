#!/bin/bash
cd /home/workspace/tejaswini-portfolio/dist
exec python3 -m http.server ${PORT:-3000}
