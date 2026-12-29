
FROM public.ecr.aws/lambda/nodejs:22

WORKDIR ${LAMBDA_TASK_ROOT}

COPY package*.json ./

RUN npm ci --omit=dev

COPY app.js lambda.js ./

CMD ["lambda.handler"]
