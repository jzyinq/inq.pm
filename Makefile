PORT ?= 8000

.PHONY: serve
# Serve site/ on all interfaces, for checking the page on this machine and on a phone on the same network.
serve:
	@echo "http://localhost:$(PORT)"
	@ip -4 -o addr show scope global 2>/dev/null | awk '$$2 !~ /^(docker|br-|veth)/ { split($$4, a, "/"); print "http://" a[1] ":$(PORT)" }'
	@python3 -m http.server $(PORT) --bind 0.0.0.0 --directory site
