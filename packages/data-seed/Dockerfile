FROM python:3.12-slim
WORKDIR /repo
COPY packages/data-seed/requirements.txt packages/data-seed/requirements.txt
RUN pip install --no-cache-dir -r packages/data-seed/requirements.txt
COPY packages/data-seed packages/data-seed
COPY db db
ENV PYTHONPATH=/repo/packages/data-seed
CMD ["sh", "-c", "python -m threadline_seed.generate && python -m threadline_seed.load"]
