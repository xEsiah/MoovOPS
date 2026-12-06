#!/bin/bash
TS=$(date +%Y%m%d_%H%M%S)
mysqldump -u moov_worker -pworkerpass moovops | gzip > backup_${TS}.sql.gz
find . -name "backup_*.sql.gz" -mtime +3 -delete