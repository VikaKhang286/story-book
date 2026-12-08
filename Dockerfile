FROM --platform=linux/amd64 golang:1.27.0-bookworm AS build

RUN apt update -y && apt install gcc g++ musl-dev curl git -y
RUN curl -sL https://deb.nodesource.com/setup_20.x | bash - && apt update && apt install -y openssl libssl-dev nodejs
RUN CGO_ENABLED=1 go install -tags extended github.com/gohugoio/hugo@v0.170.1

WORKDIR /app
COPY . /app

EXPOSE 1313