#!/bin/bash
cd /home/workspace/tejaswini-portfolio/dist
exec npx serve -l ${PORT:-3000}
