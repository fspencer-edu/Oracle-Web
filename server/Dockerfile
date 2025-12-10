FROM arm64v8/node:18

RUN apt-get update && apt-get install -y \
    libaio1 unzip && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy ONLY the Linux ARM Instant Client
COPY instantclient_23_26 /opt/oracle/instantclient_23_26

# Set Oracle Client paths
ENV LD_LIBRARY_PATH=/opt/oracle/instantclient_23_26
ENV OCI_LIB_DIR=/opt/oracle/instantclient_23_26
ENV PATH="$PATH:/opt/oracle/instantclient_23_26"

COPY package*.json ./
RUN npm install --unsafe-perm

COPY . .

EXPOSE 3001
CMD ["node", "index.js"]
