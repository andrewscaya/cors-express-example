#!/usr/bin/env bash

# This startup script is intended to be used with an LfPHP container.

if [[ "$1" == "-y" || "$1" == "--yes" ]]; then
    lfphp-get --force node.js-16
    npm install
    echo "127.0.0.2 api.example.com" >> /etc/hosts
else
    if [[ "$1" != "-s" && "$1" != "--start" ]]; then
        read -r -p "Do you wish to install Node.js 16? (y/N) " nodeinstall

        if [[ "$nodeinstall" == "y" || "$nodeinstall" == "Y" ]]; then
            lfphp-get --force node.js-16
            npm install
            echo "127.0.0.2 api.example.com" >> /etc/hosts
        fi
    fi
fi

if [[ -f ./server.js ]]; then
    node server.js
else
    echo -e "The root of the project was not found. ABORTING...\n"
    exit 1
fi

exit 0
