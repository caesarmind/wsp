.. _wsctl_export:

wsctl export
------------

Management of exports

Synopsis
~~~~~~~~


Management of exports

Options
~~~~~~~

::

  -h, --help[=true|false]   help for export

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
* `wsctl export create <wsctl_export_create.rst>`_ 	 - Create export file
* `wsctl export delete <wsctl_export_delete.rst>`_ 	 - Delete export file
* `wsctl export download <wsctl_export_download.rst>`_ 	 - Download export files
* `wsctl export generate-presigned-url <wsctl_export_generate-presigned-url.rst>`_ 	 - Generate a presigned url for an export file. This is helpful when an export is big and might have trouble downloading from the Workspace server.
* `wsctl export job <wsctl_export_job.rst>`_ 	 - List, show and cancel export jobs
* `wsctl export list <wsctl_export_list.rst>`_ 	 - List export files

