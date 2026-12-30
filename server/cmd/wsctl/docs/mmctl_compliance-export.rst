.. _wsctl_compliance-export:

wsctl compliance-export
-----------------------

Management of compliance exports

Synopsis
~~~~~~~~


Management of compliance exports

Options
~~~~~~~

::

  -h, --help[=true|false]   help for compliance-export

Options inherited from parent commands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

::

      --config string                             path to the configuration file (default "$XDG_CONFIG_HOME/wsctl/config")
      --disable-pager[=true|false]                disables paged output
      --insecure-sha1-intermediate[=true|false]   allows to use insecure TLS protocols, such as SHA-1
      --insecure-tls-version[=true|false]         allows to use TLS versions 1.0 and 1.1
      --json[=true|false]                         the output format will be in json format
      --local[=true|false]                        allows communicating with the server through a unix socket
      --quiet[=true|false]                        prevent wsctl to generate output for the commands
      --strict[=true|false]                       will only run commands if the wsctl version matches the server one
      --suppress-warnings[=true|false]            disables printing warning messages

SEE ALSO
~~~~~~~~

* `wsctl <wsctl.rst>`_ 	 - Remote client for the Open Source, self-hosted Slack-alternative
* `wsctl compliance-export cancel <wsctl_compliance-export_cancel.rst>`_ 	 - Cancel compliance export job
* `wsctl compliance-export create <wsctl_compliance-export_create.rst>`_ 	 - Create a compliance export job, of type 'csv' or 'actiance' or 'globalrelay'
* `wsctl compliance-export download <wsctl_compliance-export_download.rst>`_ 	 - Download compliance export file
* `wsctl compliance-export list <wsctl_compliance-export_list.rst>`_ 	 - List compliance export jobs, sorted by creation date descending (newest first)
* `wsctl compliance-export show <wsctl_compliance-export_show.rst>`_ 	 - Show compliance export job

